const express = require('express');

const {
    getAllHouses,
    createHouse,
    updateHouse,
    deleteHouse,
    getSingleHouseBySlug,
    getHouseEditHistory,
    getCreatedHousesCount,
} = require('../../controllers/house');
const {
    getHouseAccess,
    addAccessToHouseForSingleUser,
    getAvailableUsersForHouseAccess,
    removeSingleUserAccessFromHouse,
    removeMultipleUserAccessesFromHouse,
} = require('../../controllers/house/houseAccess');

const upload = require('../../middlewares/UploadMiddleware');
const houseAccessMiddleware = require('../../middlewares/HouseAccessMiddleware');

const {
    addAccessForSingleUserValidator,
    removeMultipleAccessesFromHouseValidator,
} = require('./houseValidators/houseAccessValidators');

const { createHouseValidator } = require('./houseValidators');
const { HOUSE_ACCESS_TYPE } = require('../../constants/houses/houseAccess');

const router = express.Router();

router.get('/', getAllHouses);
router.post('/', upload.single('image'), createHouseValidator, createHouse);

router.get('/total-created-house', getCreatedHousesCount);

router.get(
    '/:houseId/house-access',
    houseAccessMiddleware(HOUSE_ACCESS_TYPE.CREATOR, {
        addHouseToRequest: true,
        allowedForVisitorAdmin: true,
    }),
    getHouseAccess
);
router.get(
    '/:houseId/edit-history',
    houseAccessMiddleware(HOUSE_ACCESS_TYPE.CONTRIBUTOR, {
        addHouseToRequest: true,
        allowedForVisitorAdmin: true,
    }),
    getHouseEditHistory
);
router.post(
    '/:houseId/add-access',
    houseAccessMiddleware(HOUSE_ACCESS_TYPE.CREATOR, {
        addHouseToRequest: true,
    }),
    addAccessForSingleUserValidator,
    addAccessToHouseForSingleUser
);
router.post(
    '/:houseId/revoke-access',
    houseAccessMiddleware(HOUSE_ACCESS_TYPE.CREATOR),
    removeMultipleAccessesFromHouseValidator,
    removeMultipleUserAccessesFromHouse
);
router.delete(
    '/:houseId/revoke-access/:userId',
    houseAccessMiddleware(HOUSE_ACCESS_TYPE.CREATOR),
    removeSingleUserAccessFromHouse
);
router.get(
    '/:houseId/users-for-access',
    houseAccessMiddleware(HOUSE_ACCESS_TYPE.CREATOR, {
        addHouseToRequest: true,
    }),
    getAvailableUsersForHouseAccess
);

router.get('/:houseSlug', getSingleHouseBySlug);
router.put(
    '/:houseId',
    houseAccessMiddleware(HOUSE_ACCESS_TYPE.CONTRIBUTOR),
    upload.single('image'),
    updateHouse
);
router.delete('/:houseId', houseAccessMiddleware(HOUSE_ACCESS_TYPE.CREATOR), deleteHouse);

module.exports = router;
