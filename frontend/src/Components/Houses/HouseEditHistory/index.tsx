import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';

import Box from '@mui/material/Box';

import CustomNotFound from '../../Custom/CustomNotFound';
import CustomPagination from '../../Custom/CustomPagination';
import CustomEditHisotoryCard from '../../Custom/CustomEditHistory/CustomEditHisotoryCard';
import ShimmerLoader, { ShimmerCardLoader } from '../../Custom/CustomLoadingItems/ShimmerLoader';

import { fetchHouseEditHistoryAction } from '../../../Redux/actions/houseAction';

import { ReducerStateType } from '../../../Redux/reducers';
import { HouseEditHistoryPropsType } from './interfaces';

import styles from './styles.module.css';
import { TABLE_ROW_COUNT_OPTIONS } from '../../Custom/CustomTable/constants';

const HouseEditHistory = (props: HouseEditHistoryPropsType) => {
    const { houseId, houseEditHistory, houseEditHistoryCount, fetchHouseEditHistoryAction } = props;

    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState<number>(1);

    const renderHistoryCards = () => {
        if (!houseEditHistory) {
            return;
        }

        return houseEditHistory.map((history) => (
            <CustomEditHisotoryCard
                key={`${history.task_at.toISOString()}`}
                actionName={history.task_type}
                actionAt={history.task_at}
                actionByName={`${history.editor.firstName} ${history.editor.lastName}`}
                field={history.field}
                newValue={history.new_value}
                oldValue={history.old_value}
                shouldRenderAsHtml={history.field.toLocaleLowerCase().includes('description')}
            />
        ));
    };

    useEffect(() => {
        const loadHouseEditHistory = async () => {
            setLoading(true);
            await fetchHouseEditHistoryAction(houseId, {
                page: currentPage,
                limit: TABLE_ROW_COUNT_OPTIONS[0],
            });
            setLoading(false);
        };

        loadHouseEditHistory();
    }, [fetchHouseEditHistoryAction, houseId, currentPage]);

    if (!houseEditHistory || houseEditHistory.length === 0) {
        return (
            <CustomNotFound
                // Icon={NoEditHistoryIcon}
                iconSize={80}
                title="This expense has no edit history"
            />
        );
    }

    return (
        <Box>
            <ShimmerCardLoader loading={loading} line={2}>
                This house has been updated {houseEditHistory.length} time
                {houseEditHistory.length > 1 ? 's' : ''}
            </ShimmerCardLoader>
            <div style={{ marginTop: loading ? '45px' : '30px' }}>
                <ShimmerLoader loading={loading} itemCount={3} hasTitle hasText>
                    <div className={styles.historyItemList}>{renderHistoryCards()}</div>
                    <CustomPagination
                        page={currentPage}
                        setPage={setCurrentPage}
                        pageCount={Math.ceil(houseEditHistoryCount / TABLE_ROW_COUNT_OPTIONS[0])}
                    />
                </ShimmerLoader>
            </div>
        </Box>
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    houseEditHistory: state.house.houseEditHistory ?? [],
    houseEditHistoryCount: state.house.houseEditHistoryCount ?? 0,
});

const mapDispatchToProps = { fetchHouseEditHistoryAction };

export default connect(mapStateToProps, mapDispatchToProps)(HouseEditHistory);
