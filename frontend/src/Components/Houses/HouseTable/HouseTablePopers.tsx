import React, { useState } from 'react';
import { connect } from 'react-redux';

import Box from '@mui/material/Box';

import EditHouse from '../EditHouse';
import CustomModal from '../../Custom/CustomModal';
import ConfirmationPopover from '../../Custom/CustomPopover/ConfirmationPopover';
import TabComponentLoader from '../../Custom/CustomLoadingItems/TabComponentLoader';
import HouseTableActionColumn from './HouseTableActionColumn';

import { deleteHouseAction } from '../../../Redux/actions/houseAction';

import { HouseTablePopersPropsType } from './interfaces';

import styles from './styles.module.css';

const HouseTablePopers = (props: HouseTablePopersPropsType) => {
    const {
        selectedHouse,
        setSelectedHouse,
        loadHouseData,
        actionColumMenuAnchorEl,
        setActionColumMenuAnchorEl,
        deleteHouseAction,
    } = props;

    const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
    const [deletePopoverAnchorEl, setDeletePopoverAnchorEl] = useState<HTMLElement | null>(null);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);

    const onCloseEditModal = async () => {
        await loadHouseData({});
        setIsEditModalOpen(false);
        setSelectedHouse(null);
    };

    const onCloseDeletePopover = () => {
        setDeletePopoverAnchorEl(null);
        setSelectedHouse(null);
    };

    const onConfirmDeleteHouse = async () => {
        onCloseDeletePopover();

        if (selectedHouse?.id) {
            setIsDeleting(true);

            try {
                await deleteHouseAction(selectedHouse.id);
                await loadHouseData({});
            } finally {
                setIsDeleting(false);
            }
        }
    };

    return (
        <>
            <HouseTableActionColumn
                selectedHouse={selectedHouse}
                actionColumMenuAnchorEl={actionColumMenuAnchorEl}
                setActionColumMenuAnchorEl={setActionColumMenuAnchorEl}
                onEditOptionClick={() => setIsEditModalOpen(true)}
                onDeleteOptionClick={() => setDeletePopoverAnchorEl(actionColumMenuAnchorEl)}
            />
            {isDeleting && <TabComponentLoader />}
            {selectedHouse && (
                <>
                    <CustomModal
                        title="Edit House"
                        open={isEditModalOpen}
                        onClose={onCloseEditModal}
                    >
                        <Box className={styles.editHouseModalChildren}>
                            <EditHouse
                                houseSlug={selectedHouse.slug}
                                onEditSuccess={onCloseEditModal}
                                onEditUnsuccess={() => {}}
                            />
                        </Box>
                    </CustomModal>
                    <ConfirmationPopover
                        id={`delete-house-confirmation-${selectedHouse.id}`}
                        title="Delete House"
                        confirmationMessage="Are you sure to delete this house?"
                        isDeletion
                        anchorEl={deletePopoverAnchorEl}
                        onClose={onCloseDeletePopover}
                        onCancel={onCloseDeletePopover}
                        onYes={onConfirmDeleteHouse}
                    />
                </>
            )}
        </>
    );
};

const mapDispatchToProps = {
    deleteHouseAction,
};

export default connect(null, mapDispatchToProps)(HouseTablePopers);
