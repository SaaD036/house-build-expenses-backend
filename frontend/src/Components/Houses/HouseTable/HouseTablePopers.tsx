import React, { useState } from 'react';

import Box from '@mui/material/Box';

import EditHouse from '../EditHouse';
import CustomModal from '../../Custom/CustomModal';
import HouseTableActionColumn from './HouseTableActionColumn';

import { HouseTablePopersPropsType } from './interfaces';
import { HouseType } from '../../../Types/Houses';

import styles from './styles.module.css';

const HouseTablePopers = (props: HouseTablePopersPropsType) => {
    const { selectedHouse, setSelectedHouse, actionColumMenuAnchorEl, setActionColumMenuAnchorEl } =
        props;

    const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

    const onEditHouse = (house: HouseType) => {
        setSelectedHouse(house);
        setIsEditModalOpen(true);
    };

    const onCloseEditModal = () => {
        setIsEditModalOpen(false);
    };

    return (
        <>
            <HouseTableActionColumn
                selectedHouse={selectedHouse}
                actionColumMenuAnchorEl={actionColumMenuAnchorEl}
                setActionColumMenuAnchorEl={setActionColumMenuAnchorEl}
                onEditHouse={onEditHouse}
            />
            {selectedHouse && (
                <CustomModal title="Edit House" open={isEditModalOpen} onClose={onCloseEditModal}>
                    <Box className={styles.editHouseModalChildren}>
                        <EditHouse
                            houseSlug={selectedHouse.slug}
                            onEditSuccess={onCloseEditModal}
                            onEditUnsuccess={() => {}}
                        />
                    </Box>
                </CustomModal>
            )}
        </>
    );
};

export default HouseTablePopers;
