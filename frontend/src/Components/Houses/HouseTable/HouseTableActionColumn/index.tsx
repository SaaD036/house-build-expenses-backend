import React from 'react';

import {
    Edit as EditIcon,
    Delete as DeleteIcon,
    Info as SeeDetailsIcon,
    WorkHistory as EditHistoryIcon,
    People as HouseAccessIcon,
} from '@mui/icons-material';

import CustomMenu from '../../../Custom/CustomMenu';

import { HouseType } from '../../../../Types/Houses';
import { HouseTableActionColumnPropsType } from '../interfaces';
import { createActionColumnMenuItem } from '../../../Custom/CustomTable/utilities';

const HouseTableActionColumn = (props: HouseTableActionColumnPropsType) => {
    const {
        selectedHouse,
        actionColumMenuAnchorEl,
        setActionColumMenuAnchorEl,
        onEditHouse: onEditHouseProp,
    } = props;

    const onEditHouse = (house: HouseType) => {
        if (onEditHouseProp) {
            onEditHouseProp(house);
        }

        setActionColumMenuAnchorEl(null);
    };

    const onDeleteHouse = (house: HouseType) => {
        // Placeholder handler for Delete house
    };

    const onSeeHouseDetails = (house: HouseType) => {
        // Placeholder handler for See house details
    };

    const onSeeHouseEditHistory = (house: HouseType) => {
        // Placeholder handler for See house edit history
    };

    const onSeeHouseAccess = (house: HouseType) => {
        // Placeholder handler for See house access
    };

    const onActionColumnMenuClose = () => {
        setActionColumMenuAnchorEl(null);
    };

    const getActionColumnMenuItems = () => {
        return [
            createActionColumnMenuItem('edit_house', 'Edit house', EditIcon, () =>
                onEditHouse(selectedHouse)
            ),
            createActionColumnMenuItem('delete_house', 'Delete house', DeleteIcon, () =>
                onDeleteHouse(selectedHouse)
            ),
            createActionColumnMenuItem(
                'see_house_details',
                'See house details',
                SeeDetailsIcon,
                () => onSeeHouseDetails(selectedHouse)
            ),
            createActionColumnMenuItem(
                'see_house_edit_history',
                'See house edit history',
                EditHistoryIcon,
                () => onSeeHouseEditHistory(selectedHouse)
            ),
            createActionColumnMenuItem(
                'see_house_access',
                'See house access',
                HouseAccessIcon,
                () => onSeeHouseAccess(selectedHouse)
            ),
        ];
    };

    return (
        <CustomMenu
            id={`see-house-table-menu-${selectedHouse.id}`}
            items={getActionColumnMenuItems()}
            open={Boolean(actionColumMenuAnchorEl)}
            anchorEl={actionColumMenuAnchorEl}
            onClose={onActionColumnMenuClose}
        />
    );
};

export default HouseTableActionColumn;
