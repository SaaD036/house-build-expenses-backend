import React, { useEffect, useMemo, useState } from 'react';
import { connect } from 'react-redux';

import Box from '@mui/material/Box';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';

import UserAccessCard from './UserAccessCard';
import CustomNotFound from '../../Custom/CustomNotFound';
import CustomPagination from '../../Custom/CustomPagination';
import ShimmerLoader from '../../Custom/CustomLoadingItems/ShimmerLoader';
import ConfirmationPopover from '../../Custom/CustomPopover/ConfirmationPopover';

import { fetchHouseAccessAction } from '../../../Redux/actions/houseAction';

import { ReducerStateType } from '../../../Redux/reducers';
import { UserAccessListPropsType } from './interfaces';
import { UserAccessItemType } from '../../../Types/Users';

import styles from './styles.module.css';
import { TABLE_ROW_COUNT_OPTIONS } from '../../Custom/CustomTable/constants';

const UserAccessList = ({
    houseId,
    houseAccess,
    houseAccessCount,
    fetchHouseAccessAction,
    onRemove,
}: UserAccessListPropsType) => {
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState<boolean>(false);
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [selectedAccess, setSelectedAccess] = useState<UserAccessItemType | null>(null);

    const handleOpenRemoveConfirm = (
        event: React.MouseEvent<HTMLElement>,
        address: UserAccessItemType
    ) => {
        setAnchorEl(event.currentTarget);
        setSelectedAccess(address);
    };

    const handleClosePopover = () => {
        setAnchorEl(null);
        setSelectedAccess(null);
    };

    const handleConfirmRemove = async () => {
        if (selectedAccess !== null && onRemove) {
            await onRemove(selectedAccess.id);
        }

        handleClosePopover();
    };

    const confirmationMessage = useMemo(() => {
        return (
            <div>
                Are you sure you want to remove the access of{' '}
                <b>
                    {selectedAccess?.accessFor.firstName ?? ''} as {selectedAccess?.role ?? ''}
                </b>
                ?
            </div>
        );
    }, [selectedAccess]);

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
        <>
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
                                onRemove={handleOpenRemoveConfirm}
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
            <ConfirmationPopover
                id="remove-access-confirmation-popover"
                anchorEl={anchorEl}
                onClose={handleClosePopover}
                onCancel={handleClosePopover}
                onYes={handleConfirmRemove}
                isDeletion
                title="Remove Access"
                confirmationMessage={confirmationMessage}
            />
        </>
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
