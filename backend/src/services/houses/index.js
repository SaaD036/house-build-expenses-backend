const { get } = require('lodash');
const { Sequelize } = require('sequelize');

const { House, HouseEditHistory, sequelize } = require('../../models');

const {
    prepareFiltersForHousesList,
    prepareWhereFilterForHouseAccess,
    prepareWhereFilterForHouseEditHistory,
} = require('../../queryHelper/houses');

const {
    prepareDataForHouseEditTableRow,
    prepareValueColumnDataForHouseEdit,
} = require('../../utilities/houses/houseEditHistoryUtilities');
const { BadRequestError, NotFoundError } = require('../../utilities/errors/ApiError');
const { compareHouseAddress } = require('../../utilities/houses/houseAddressUtilities');
const { uploadImageToCloudinary, replaceImageInCloudinary } = require('../../libs/Cloudinary');
const { getHouseAccessTypeFromQuery } = require('../../utilities/houses/houseAccess');

const { CLOUDINARY_FOLDERS } = require('../../constants');
const { UserRole } = require('../../constants/roles');
const { HOUSE_TABLES } = require('../../constants/houses');
const { HOUSE_TABLE_COLUMN_NAMES } = require('../../constants/houses/houseTablesColumnName');

const fetchHouseListService = async (params, loggedInUser) => {
    const { offset, limit, where } = prepareFiltersForHousesList(params);
    const { ownerType = 'owned', accessType = null } = params;

    const [housesList, houseCount] = await Promise.all([
        House.findAll({
            include: [
                {
                    association: 'owner',
                    attributes: ['id', 'firstName', 'lastName'],
                    required: true,
                },
            ],
            offset,
            limit,
            where: prepareWhereFilterForHouseAccess(loggedInUser, where, { ownerType, accessType }),
            attributes: {
                include: [
                    [
                        Sequelize.literal(`(
                        SELECT ha.access_type 
                        FROM house_access AS ha 
                        WHERE ha.house_id = "House"."id" 
                          AND ha.user_id = ${sequelize.escape(loggedInUser.id)}
                        LIMIT 1
                    )`),
                        'accessType',
                    ],
                ],
            },
            raw: true,
            nest: true,
        }),
        House.count({
            where: prepareWhereFilterForHouseAccess(loggedInUser, where, { ownerType, accessType }),
            include: [
                {
                    association: 'owner',
                    attributes: ['id', 'firstName', 'lastName'],
                    required: true,
                },
            ],
        }),
    ]);

    const houseListWithAccessType = housesList.map((house) => ({
        ...house,
        accessType: getHouseAccessTypeFromQuery(house, loggedInUser),
    }));

    return { housesList: houseListWithAccessType, houseCount };
};

const createHouseService = async (payloads, loggedInUser) => {
    const { name, address, floorCount, file, description } = payloads;
    let imageUrl = null;

    const houseCount = await House.count({ where: { ownerId: loggedInUser.id } });

    if (houseCount >= 2) {
        throw new BadRequestError('you already have created 2 houses');
    }

    if (file) {
        const uploadResult = await uploadImageToCloudinary(file.buffer, CLOUDINARY_FOLDERS.HOUSES);
        imageUrl = uploadResult.secure_url;
    }

    await House.create({
        name,
        address,
        floorCount: isNaN(floorCount) ? 1 : Number(floorCount),
        ownerId: loggedInUser.id,
        isApproved: loggedInUser.role === UserRole.ADMIN,
        imageUrl,
        description,
    });
};

const fetchHouseDetailsBySlugService = async (slug, loggedInUser) => {
    const houseDetails = await House.findOne({
        where: prepareWhereFilterForHouseAccess(
            loggedInUser,
            {
                slug,
            },
            { ownerType: 'all' }
        ),
        include: [
            {
                association: 'owner',
                attributes: ['id', 'firstName', 'lastName'],
            },
        ],
        attributes: {
            include: [
                [
                    Sequelize.literal(`(
                        SELECT COUNT(*)::integer 
                        FROM house_access AS ha 
                        WHERE ha.house_id = "House"."id"
                    )`),
                    'accessCount',
                ],
                [
                    Sequelize.literal(`(
                        SELECT COUNT(*)::integer 
                        FROM house_edit_history AS heh 
                        WHERE heh.house_id = "House"."id"
                    )`),
                    'editCount',
                ],
                [
                    Sequelize.literal(`(
                        SELECT ha.access_type 
                        FROM house_access AS ha 
                        WHERE ha.house_id = "House"."id" 
                          AND ha.user_id = ${sequelize.escape(loggedInUser.id)}
                        LIMIT 1
                    )`),
                    'accessType',
                ],
            ],
        },
    });

    if (!houseDetails) {
        throw new NotFoundError('house not found');
    }

    const houseData = houseDetails.toJSON();

    if ((get(houseData, 'accessType') ?? '').length !== 0) {
        delete houseData.accessCount;
        delete houseData.editCount;
    }

    return {
        ...houseData,
        accessType: getHouseAccessTypeFromQuery(houseData, loggedInUser),
    };
};

const updateHouseService = async (id, bodyData = {}, loggedInUser) => {
    const { name, floorCount, address, imageFile, description } = bodyData;
    const updateLog = [];

    const houseDetails = await House.findOne({
        where: { id },
    });

    if (!houseDetails) {
        throw new NotFoundError('house not found');
    }

    if ((name || '').trim().length >= 1 && (name || '').trim() !== houseDetails.name) {
        updateLog.push(
            prepareDataForHouseEditTableRow(
                id,
                loggedInUser.id,
                HOUSE_TABLES.HOUSE,
                HOUSE_TABLE_COLUMN_NAMES.name.dbKey,
                prepareValueColumnDataForHouseEdit(name.trim(), houseDetails.name)
            )
        );

        houseDetails.name = name.trim();
    }

    if (!!floorCount && !isNaN(floorCount) && Number(floorCount) !== houseDetails.floorCount) {
        updateLog.push(
            prepareDataForHouseEditTableRow(
                id,
                loggedInUser.id,
                HOUSE_TABLES.HOUSE,
                HOUSE_TABLE_COLUMN_NAMES.floorCount.dbKey,
                prepareValueColumnDataForHouseEdit(Number(floorCount), houseDetails.floorCount)
            )
        );

        houseDetails.floorCount = Number(floorCount);
    }

    if (!!address && !compareHouseAddress(address, houseDetails.address)) {
        updateLog.push(
            prepareDataForHouseEditTableRow(
                id,
                loggedInUser.id,
                HOUSE_TABLES.HOUSE,
                HOUSE_TABLE_COLUMN_NAMES.address.dbKey,
                prepareValueColumnDataForHouseEdit(address, houseDetails.address)
            )
        );

        houseDetails.address = address;
    }

    if (imageFile) {
        const { secure_url } = await replaceImageInCloudinary(
            imageFile.buffer,
            houseDetails.imageUrl,
            CLOUDINARY_FOLDERS.HOUSES
        );

        updateLog.push(
            prepareDataForHouseEditTableRow(
                id,
                loggedInUser.id,
                HOUSE_TABLES.HOUSE,
                HOUSE_TABLE_COLUMN_NAMES.imageUrl.dbKey,
                prepareValueColumnDataForHouseEdit(
                    houseDetails.imageUrl ? 'image updated' : 'image added'
                )
            )
        );

        houseDetails.imageUrl = secure_url;
    }

    if (!!description && houseDetails.description !== description) {
        updateLog.push(
            prepareDataForHouseEditTableRow(
                id,
                loggedInUser.id,
                HOUSE_TABLES.HOUSE,
                HOUSE_TABLE_COLUMN_NAMES.description.dbKey,
                prepareValueColumnDataForHouseEdit(description.trim(), houseDetails.description)
            )
        );

        houseDetails.description = description.trim();
    }

    if (updateLog.length === 0) {
        return;
    }

    await sequelize.transaction(async (t) => {
        await Promise.all([
            houseDetails.save({ transaction: t }),
            HouseEditHistory.bulkCreate(updateLog, { transaction: t }),
        ]);
    });
};

const deleteHouseService = async (houseId, loggedInUser) => {
    await sequelize.transaction(async (t) => {
        await Promise.all([
            House.destroy({ where: { id: houseId } }, { transaction: t }),
            HouseEditHistory.create(
                prepareDataForHouseEditTableRow(
                    houseId,
                    loggedInUser.id,
                    HOUSE_TABLES.HOUSE,
                    HOUSE_TABLE_COLUMN_NAMES.isDeleted.dbKey,
                    prepareValueColumnDataForHouseEdit(true, false)
                ),
                { transaction: t }
            ),
        ]);
    });
};

const fetchHouseEditHistoryService = async (houseId, params) => {
    const { offset, limit, where } = prepareWhereFilterForHouseEditHistory({ houseId, ...params });
    const include = [
        {
            association: 'editor',
            attributes: ['id', 'firstName', 'lastName'],
            required: true,
        },
    ];

    const [editHistory, editHistoryCount] = await Promise.all([
        HouseEditHistory.findAll({
            where,
            limit,
            offset,
            include,
            attributes: ['id', 'editedTable', 'editedColumn', 'value', 'createdAt'],
        }),
        HouseEditHistory.count({ where, include }),
    ]);

    return { houseEditHistory: editHistory, houseEditHistoryCount: editHistoryCount };
};

const getCreatedHousesCountByUserId = async (userId) => {
    return await House.count({
        where: {
            ownerId: userId,
        },
    });
};

module.exports = {
    fetchHouseListService,
    createHouseService,
    updateHouseService,
    fetchHouseDetailsBySlugService,
    deleteHouseService,
    fetchHouseEditHistoryService,
    getCreatedHousesCountByUserId,
};
