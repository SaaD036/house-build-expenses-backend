import React, { useState } from 'react';
import { connect } from 'react-redux';

import Box from '@mui/material/Box';

import EditHouse from '../EditHouse';
import HouseModal from '../HouseModal';
import CustomModal from '../../Custom/CustomModal';
import ConfirmationPopover from '../../Custom/CustomPopover/ConfirmationPopover';
import TabComponentLoader from '../../Custom/CustomLoadingItems/TabComponentLoader';
import HouseTableActionColumn from './HouseTableActionColumn';

import { deleteHouseAction } from '../../../Redux/actions/houseAction';

import { HOUSE_MODAL_TAB } from '../../../Constants/Houses';

import { HouseModalTabKeyType } from '../HouseModal/interfaces';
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
    const [houseModalTabKey, setHouseModalTabKey] = useState<HouseModalTabKeyType>();
    const [deletePopoverAnchorEl, setDeletePopoverAnchorEl] = useState<HTMLElement | null>(null);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);

    const onCloseEditModal = async () => {
        await loadHouseData({});
        setIsEditModalOpen(false);
        setSelectedHouse(null);
    };

    const onCloseHouseModal = () => {
        setHouseModalTabKey(undefined);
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
                onSeeDetailsOptionClick={() => setHouseModalTabKey(HOUSE_MODAL_TAB.DETAILS.key)}
                onSeeEditHistoryOptionClick={() =>
                    setHouseModalTabKey(HOUSE_MODAL_TAB.EDIT_HISTORY.key)
                }
                onSeeAccessOptionClick={() => setHouseModalTabKey(HOUSE_MODAL_TAB.ACCESS_LIST.key)}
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
                    {houseModalTabKey && (
                        <HouseModal
                            house={selectedHouse}
                            houseModalTabKey={houseModalTabKey}
                            onCloseModal={onCloseHouseModal}
                        />
                    )}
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
