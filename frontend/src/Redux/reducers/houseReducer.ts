import {
    FETCH_HOUSE_DETAILS,
    FETCH_HOUSE_DETAILS_ERROR,
    FETCH_HOUSE_LIST,
    FETCH_CREATED_HOUSE_COUNT,
    CREATE_HOUSE,
    FETCH_HOUSE_EDIT_HISTORY,
    FETCH_HOUSE_ACCESS,
} from '../types/houses';

import { HouseReducerStateType } from './reducerDataType';

const initialState: HouseReducerStateType = {
    house: null,
    houseList: null,
    houseCount: null,
    houseLastFetchTime: null,
    createdHouseCount: 0,
    houseEditHistory: [],
    houseAccess: [],
    houseAccessCount: 0,
};

const reducer = (
    state: HouseReducerStateType & { createHouseCount?: any } = initialState,
    action: { type: string; payload: Partial<HouseReducerStateType> }
) => {
    const { type, payload } = action;

    if (type === FETCH_HOUSE_LIST) {
        const { houseList, houseCount } = payload;

        return {
            ...state,
            houseList,
            houseCount,
        };
    }

    if (type === FETCH_HOUSE_DETAILS) {
        const { house } = payload;

        return {
            ...state,
            house,
            houseLastFetchTime: new Date(),
        };
    }

    if (type === FETCH_HOUSE_DETAILS_ERROR) {
        return {
            ...state,
            house: null,
            houseLastFetchTime: new Date(),
        };
    }

    if (type === FETCH_CREATED_HOUSE_COUNT) {
        const { createdHouseCount } = payload;

        return {
            ...state,
            createdHouseCount,
        };
    }

    if (type === CREATE_HOUSE) {
        return {
            ...state,
            createdHouseCount: state.createdHouseCount + 1,
        };
    }

    if (type === FETCH_HOUSE_EDIT_HISTORY) {
        const { houseEditHistory, houseEditHistoryCount } = payload;

        return {
            ...state,
            houseEditHistory,
            houseEditHistoryCount,
        };
    }

    if (type === FETCH_HOUSE_ACCESS) {
        const { houseAccess, houseAccessCount } = payload;

        return {
            ...state,
            houseAccess,
            houseAccessCount,
        };
    }

    return state;
};

export default reducer;
