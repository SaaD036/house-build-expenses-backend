import React, { useCallback, useEffect, useState } from 'react';
import { connect } from 'react-redux';

import UserAccessList from '../../Users/UserAccessList';

import {
    fetchHouseAccessAction,
    addAccessToHouseAction,
    removeHouseAccessAction,
} from '../../../Redux/actions/houseAction';

import { HouseAccessListPropsType } from './interfaces';
import { HouseAccessType } from '../../../Types/Houses';
import { ReducerStateType } from '../../../Redux/reducers';

import { HOUSE_ACCESS_DROPDOWN_OPTIONS } from './constants';
import { TABLE_ROW_COUNT_OPTIONS } from '../../Custom/CustomTable/constants';

const HouseAccessList = (props: HouseAccessListPropsType) => {
    const {
        houseId,
        houseAccess,
        houseAccessCount,
        fetchHouseAccessAction,
        addAccessToHouseAction,
        removeHouseAccessAction,
    } = props;

    const [isLoading, setIsLoading] = useState(false);

    const loadHouseAccess = useCallback(
        async (filters = {}) => {
            setIsLoading(true);
            await fetchHouseAccessAction(Number(houseId), filters);
            setIsLoading(false);
        },
        [fetchHouseAccessAction, houseId]
    );

    const handleRemoveHouseAccess = async (accessedUserId: string | number, page: number) => {
        setIsLoading(true);

        await removeHouseAccessAction(houseId, accessedUserId);
        await loadHouseAccess({
            page,
            limit: TABLE_ROW_COUNT_OPTIONS[0],
        });

        setIsLoading(false);
    };

    const handleAddUpdateHouseAccess = async (
        userId: number,
        accessType: HouseAccessType,
        page: number
    ) => {
        await addAccessToHouseAction(houseId, { userId, accessType });
        loadHouseAccess({
            page,
            limit: TABLE_ROW_COUNT_OPTIONS[0],
        });
    };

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
            userAccessDropdownItems={HOUSE_ACCESS_DROPDOWN_OPTIONS}
            loadUserAccess={loadHouseAccess}
            onRemoveAccess={handleRemoveHouseAccess}
            onCreateUpdateAccess={handleAddUpdateHouseAccess}
        />
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    houseAccess: state.house.houseAccess ?? [],
    houseAccessCount: state.house.houseAccessCount ?? 0,
});

const mapDispatchToProps = {
    fetchHouseAccessAction,
    addAccessToHouseAction,
    removeHouseAccessAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(HouseAccessList);
