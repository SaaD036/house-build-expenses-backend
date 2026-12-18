import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { connect } from 'react-redux';

import HouseTable from '../HouseTable';
import HouseCardList from '../HouseCardList';
import HouseNotFound from '../HouseNotFound';
import CustomPagination from '../../Custom/CustomPagination';
import TabComponentLoader from '../../Custom/CustomLoadingItems/TabComponentLoader';
import SwitchViewButtonSectionContainer from '../../CardContainer/SwitchViewButtonSectionContainer';

import { getNoHouseWarningText } from './utilities';
import { fetchHouseList } from '../../../Redux/actions/houseAction';

import { SeeHousePropsType } from '../interfaces';
import { ReducerStateType } from '../../../Redux/reducers';

import { Views } from '../../../Constants/General';
import { TABLE_ROW_COUNT_OPTIONS } from '../../Custom/CustomTable/constants';

const SeeHouses = (props: SeeHousePropsType) => {
    const { currentView, houseList, houseCount, houseTypes, fetchHouseList } = props;

    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [housesPerPage, setHousesPerPage] = useState(TABLE_ROW_COUNT_OPTIONS[0]);

    const { cardContainerTitle, noHouseMessage } = useMemo(
        () => getNoHouseWarningText(houseTypes),
        [houseTypes]
    );

    const loadHouseData = useCallback(
        async (filters?: any) => {
            setLoading(true);

            let ownerType: string | undefined;
            if (houseTypes === 'your_created') {
                ownerType = 'owned';
            } else if (houseTypes === 'shared') {
                ownerType = 'shared';
            }

            await fetchHouseList({
                page: currentPage,
                limit: housesPerPage,
                ...(ownerType ? { ownerType } : {}),
                ...filters,
            });
            setLoading(false);
        },
        [currentPage, housesPerPage, houseTypes, setLoading, fetchHouseList]
    );

    useEffect(() => {
        loadHouseData({ page: currentPage, limit: housesPerPage });
    }, [housesPerPage, currentPage, loadHouseData]);

    if (!houseCount) {
        return <HouseNotFound title={noHouseMessage} />;
    }

    return (
        <div>
            {loading && <TabComponentLoader />}
            <SwitchViewButtonSectionContainer title={cardContainerTitle} />
            {currentView === Views.CARD ? (
                <HouseCardList
                    houses={houseList ?? []}
                    houseTypes={houseTypes}
                    loadHouseData={loadHouseData}
                />
            ) : (
                <HouseTable
                    houses={houseList ?? []}
                    houseTypes={houseTypes}
                    loadHouseData={loadHouseData}
                />
            )}
            <CustomPagination
                page={currentPage}
                setPage={setCurrentPage}
                pageCount={Math.ceil((houseCount ?? 0) / housesPerPage)}
                itemsPerPage={{
                    itemsPerPageCount: TABLE_ROW_COUNT_OPTIONS,
                    selectedItemsPerPage: housesPerPage,
                    setItemsPerPageCount: (sizePerPage) => setHousesPerPage(sizePerPage),
                }}
            />
        </div>
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    currentView: state.general.currentView,
    houseList: state.house.houseList,
    houseCount: state.house.houseCount,
});

const mapDispatchToProps = { fetchHouseList };

export default connect(mapStateToProps, mapDispatchToProps)(SeeHouses);
