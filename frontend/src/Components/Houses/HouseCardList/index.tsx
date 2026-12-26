import React, { useState } from 'react';

import { Box, Grid } from '@mui/material';

import HouseCard from './HouseCard';
import HouseTablePopers from '../HouseTable/HouseTablePopers';

import { HouseTablePropsType } from '../interfaces';
import { HouseType } from '../../../Types/Houses';

import styles from './styles.module.css';

const HouseCardList = (props: HouseTablePropsType) => {
    const { houses, loadHouseData } = props;

    const [selectedHouse, setSelectedHouse] = useState<HouseType | null>(null);
    const [actionColumMenuAnchorEl, setActionColumMenuAnchorEl] = useState<null | HTMLElement>(
        null
    );

    const handleActionMenuClick = (event: React.MouseEvent<HTMLElement>, house: HouseType) => {
        setActionColumMenuAnchorEl(event.currentTarget);
        setSelectedHouse(house);
    };

    return (
        <Box className={styles.houseListContainer}>
            {selectedHouse && (
                <HouseTablePopers
                    selectedHouse={selectedHouse}
                    loadHouseData={loadHouseData}
                    setSelectedHouse={setSelectedHouse}
                    actionColumMenuAnchorEl={actionColumMenuAnchorEl}
                    setActionColumMenuAnchorEl={setActionColumMenuAnchorEl}
                />
            )}
            <Grid container spacing={3}>
                {houses.map((h) => (
                    <Grid item xs={12} sm={6} md={4} key={h.slug}>
                        <HouseCard house={h} onActionMenuClick={handleActionMenuClick} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default HouseCardList;
