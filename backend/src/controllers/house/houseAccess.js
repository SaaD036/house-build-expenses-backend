const {
    addAccessToHouseService,
    fetchAccessListForHouseService,
    removeUserAccessesFromHouseService,
    fetchAvailableUserListForHouseAccess,
} = require('../../services/houses/houseAccessService');

const {
    sendApiSuccessResponse,
    preparePaginationResponse,
} = require('../../utilities/apiUtils/apiResponseHandler');

const { HTTP_STATUS } = require('../../constants/http');

/**
 * @desciption    Fetch user-access list for a house
 * @route         POST /api/house/:houseId/house-access
 * @access        Admin, Creator
 */
const getHouseAccess = async (req, res, next) => {
    try {
        const { houseId } = req.params;
        const { name, accessType, page = 1, limit = 10 } = req.query;

        const { houseAccess, houseAccessCount } = await fetchAccessListForHouseService(houseId, {
            searchTerm: name,
            accessType,
            page,
            limit,
        });

        return sendApiSuccessResponse(res, {
            statusCode: HTTP_STATUS.OK,
            message: 'House access list fetched',
            data: { house: req.house, houseAccess },
            meta: {
                pagination: preparePaginationResponse(houseAccessCount, page, limit),
            },
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desciption    Add access for a single user to house
 * @route         POST /api/house/:houseId/add-access
 * @access        Admin, Creator
 */
const addAccessToHouseForSingleUser = async (req, res, next) => {
    try {
        const { userId, accessType } = req.body;

        await addAccessToHouseService([{ userId, accessType }], req.house, req.user);

        return sendApiSuccessResponse(res, {
            statusCode: HTTP_STATUS.CREATED,
            message: 'access created/updated',
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desciption    Add access for multiple users to house
 * @route         POST /api/house/:houseId/add-multiple-access
 * @access        Admin, Creator
 */
const addAccessToHouseForMultipleUser = async (req, res, next) => {
    try {
        const { houseSlug } = req.params;

        await addAccessToHouseService(houseSlug, req.user);

        return sendApiSuccessResponse(res, {
            statusCode: HTTP_STATUS.CREATED,
            message: 'access created',
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desciption    Remove access for single user from house
 * @route         DELETE /api/house/:houseId/revoke-access/:userId
 * @access        Admin, Creator
 */
const removeSingleUserAccessFromHouse = async (req, res, next) => {
    try {
        const { houseId, userId } = req.params;

        const data = await removeUserAccessesFromHouseService(houseId, [userId], req.user);

        return sendApiSuccessResponse(res, {
            statusCode: HTTP_STATUS.OK,
            message: 'Access revoked',
            data,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desciption    Remove access for multi-users from house
 * @route         POST /api/house/:houseId/revoke-access
 * @access        Admin, Creator
 */
const removeMultipleUserAccessesFromHouse = async (req, res, next) => {
    try {
        const { houseId } = req.params;
        const { userIdxPayload } = req.body;
        const userIdx = [...new Set(userIdxPayload.map((idx) => idx.id))];

        const data = await removeUserAccessesFromHouseService(houseId, userIdx, req.user);

        return sendApiSuccessResponse(res, {
            statusCode: HTTP_STATUS.OK,
            message: 'Access revoked',
            data,
        });
    } catch (error) {
        next(error);
    }
};

/**
 * @desciption    Fetch available users for a house to access
 * @route         GET /api/house/:houseId/users-for-access
 * @access        Admin, Creator
 */
const getAvailableUsersForHouseAccess = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, searchTerm = '' } = req.query;
        const { users, totalUserCount } = await fetchAvailableUserListForHouseAccess(req.house, {
            page,
            limit,
            searchTerm,
        });

        return sendApiSuccessResponse(res, {
            statusCode: HTTP_STATUS.OK,
            message: 'Available users for house access are fetched.',
            data: {
                availableUsers: users,
                totalAvailableUsersCount: totalUserCount,
            },
            meta: {
                pagination: preparePaginationResponse(totalUserCount, page, limit),
            },
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getHouseAccess,
    addAccessToHouseForSingleUser,
    addAccessToHouseForMultipleUser,
    getAvailableUsersForHouseAccess,
    removeSingleUserAccessFromHouse,
    removeMultipleUserAccessesFromHouse,
};
