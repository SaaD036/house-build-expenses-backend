import React, { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';

import UserAccessCard from './UserAccessCard';
import CustomNotFound from '../../Custom/CustomNotFound';
import CustomPagination from '../../Custom/CustomPagination';
import ShimmerLoader from '../../Custom/CustomLoadingItems/ShimmerLoader';
import ConfirmationPopover from '../../Custom/CustomPopover/ConfirmationPopover';

import { UserAccessListPropsType } from './interfaces';
import { UserAccessItemType } from '../../../Types/Users';

import styles from './styles.module.css';
import { TABLE_ROW_COUNT_OPTIONS } from '../../Custom/CustomTable/constants';

const UserAccessList = <T extends string = string>(props: UserAccessListPropsType<T>) => {
    const {
        userAccess,
        loadingUsersAccess,
        userAccessCount,
        userAccessDropdownItems,
        onRemoveAccess,
        loadUserAccess,
        onCreateUpdateAccess,
    } = props;

    const [page, setPage] = useState(1);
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
        if (selectedAccess !== null) {
            await onRemoveAccess(selectedAccess.accessFor.id, page);
        }

        handleClosePopover();
    };

    const updatePageAndLoadAccessData = async (p: number) => {
        setPage(p);
        loadUserAccess({ page: p, limit: TABLE_ROW_COUNT_OPTIONS[0] });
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

    return (
        <>
            <ShimmerLoader loading={loadingUsersAccess} itemCount={3} hasTitle hasText>
                {!loadingUsersAccess && userAccess.length === 0 ? (
                    <CustomNotFound
                        title="No access for this house is granted yet"
                        Icon={AccessibilityNewIcon}
                        iconSize={100}
                    />
                ) : (
                    <Box className={styles.listContainer}>
                        {userAccess.map((access) => (
                            <UserAccessCard
                                key={`house-modal-access-${access.id}`}
                                userAccess={access}
                                userAccessDropdownItems={userAccessDropdownItems}
                                onRemove={handleOpenRemoveConfirm}
                                onCreateUpdateAccess={async (userId: number, accessType: T) =>
                                    await onCreateUpdateAccess(userId, accessType, page)
                                }
                            />
                        ))}
                        <CustomPagination
                            page={page}
                            pageCount={userAccessCount / TABLE_ROW_COUNT_OPTIONS[0]}
                            setPage={updatePageAndLoadAccessData}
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

export default UserAccessList;
