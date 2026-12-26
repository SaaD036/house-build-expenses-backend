import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';

import Box from '@mui/material/Box';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';

import UserAccessCard from './UserAccessCard';
import CustomNotFound from '../../Custom/CustomNotFound';
import CustomPagination from '../../Custom/CustomPagination';
import ShimmerLoader from '../../Custom/CustomLoadingItems/ShimmerLoader';

import { fetchHouseAccessAction } from '../../../Redux/actions/houseAction';

import { ReducerStateType } from '../../../Redux/reducers';
import { UserAccessListPropsType } from './interfaces';

import styles from './styles.module.css';
import { TABLE_ROW_COUNT_OPTIONS } from '../../Custom/CustomTable/constants';

const UserAccessList = ({
    houseId,
    houseAccess,
    houseAccessCount,
    fetchHouseAccessAction,
}: UserAccessListPropsType) => {
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState<boolean>(false);

    const handleRemoveAccess = (id: string) => {};

    useEffect(() => {
        if (isNaN(Number(houseId))) {
            return;
        }

        const loadHouseAccess = async () => {
            setLoading(true);
            await fetchHouseAccessAction(Number(houseId), {
                page,
                limit: TABLE_ROW_COUNT_OPTIONS[0],
            });
            setLoading(false);
        };

        loadHouseAccess();
    }, [fetchHouseAccessAction, houseId, page]);

    return (
        <ShimmerLoader loading={loading} itemCount={3} hasTitle hasText>
            {!loading && houseAccess.length === 0 ? (
                <CustomNotFound
                    title="No access for this house is granted yet"
                    Icon={AccessibilityNewIcon}
                    iconSize={100}
                />
            ) : (
                <Box className={styles.listContainer}>
                    {houseAccess.map((access) => (
                        <UserAccessCard
                            key={`house-modal-access-${access.id}`}
                            userAccess={access}
                            onRemove={handleRemoveAccess}
                        />
                    ))}
                    <CustomPagination
                        page={page}
                        pageCount={houseAccessCount / TABLE_ROW_COUNT_OPTIONS[0]}
                        setPage={(p: number) => setPage(p)}
                    />
                </Box>
            )}
        </ShimmerLoader>
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    houseAccess: state.house.houseAccess ?? [],
    houseAccessCount: state.house.houseAccessCount ?? 0,
});

const mapDispatchToProps = {
    fetchHouseAccessAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(UserAccessList);
