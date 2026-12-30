import React, { useCallback, useEffect, useState } from 'react';
import { connect } from 'react-redux';

import UserAccessList from '../../Users/UserAccessList';

import {
    fetchHouseAccessAction,
    removeHouseAccessAction,
} from '../../../Redux/actions/houseAction';

import { ReducerStateType } from '../../../Redux/reducers';
import { HouseAccessListPropsType } from './interfaces';

import { TABLE_ROW_COUNT_OPTIONS } from '../../Custom/CustomTable/constants';

const HouseAccessList = (props: HouseAccessListPropsType) => {
    const { houseId, houseAccess, houseAccessCount, fetchHouseAccessAction } = props;

    const [isLoading, setIsLoading] = useState(false);

    const loadHouseAccess = useCallback(
        async (filters = {}) => {
            setIsLoading(true);
            await fetchHouseAccessAction(Number(houseId), filters);
            setIsLoading(false);
        },
        [fetchHouseAccessAction, houseId]
    );

    useEffect(() => {
        if (isNaN(Number(houseId))) {
            return;
        }

        loadHouseAccess({
            page: 1,
            limit: TABLE_ROW_COUNT_OPTIONS[0],
        });
    }, [loadHouseAccess, houseId]);

    return (
        <UserAccessList
            loadingUsersAccess={isLoading}
            userAccess={houseAccess}
            userAccessCount={houseAccessCount}
            onRemoveAccess={(houseAccessId: string | number) => {}}
            loadUserAccess={loadHouseAccess}
        />
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    houseAccess: state.house.houseAccess ?? [],
    houseAccessCount: state.house.houseAccessCount ?? 0,
});

const mapDispatchToProps = {
    fetchHouseAccessAction,
    removeHouseAccessAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(HouseAccessList);
