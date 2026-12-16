const get = require('lodash/get');

const { HOUSE_ACCESS_TYPE } = require('./../../constants/houses/houseAccess');

const getHouseAccessTypeFromQuery = (houseData, loggedInUser) => {
    let userAccessToThisHouse =
        Number(houseData.ownerId) === Number(loggedInUser.id)
            ? HOUSE_ACCESS_TYPE.CREATOR
            : loggedInUser.role;

    return get(houseData, 'accessType', null) ?? userAccessToThisHouse;
};

module.exports = { getHouseAccessTypeFromQuery };
