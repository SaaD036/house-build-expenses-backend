import React from 'react';

import {
    Edit as EditIcon,
    Delete as DeleteIcon,
    Info as SeeDetailsIcon,
    WorkHistory as EditHistoryIcon,
    People as HouseAccessIcon,
} from '@mui/icons-material';

import CustomMenu from '../../../Custom/CustomMenu';

import { createActionColumnMenuItem } from '../../../Custom/CustomTable/utilities';

import { HouseTableActionColumnPropsType } from '../interfaces';

const HouseTableActionColumn = (props: HouseTableActionColumnPropsType) => {
    const {
        selectedHouse,
        actionColumMenuAnchorEl,
        setActionColumMenuAnchorEl,
        onEditOptionClick,
        onDeleteOptionClick,
        onSeeDetailsOptionClick,
        onSeeEditHistoryOptionClick,
        onSeeAccessOptionClick,
    } = props;

    const onSeeHouseDetails = () => {
        onActionColumnMenuClose();
        onSeeDetailsOptionClick?.();
    };

    const onSeeHouseEditHistory = () => {
        onActionColumnMenuClose();
        onSeeEditHistoryOptionClick?.();
    };

    const onSeeHouseAccess = () => {
        onActionColumnMenuClose();
        onSeeAccessOptionClick?.();
    };

    const onActionColumnMenuClose = () => {
        setActionColumMenuAnchorEl(null);
    };

    const getActionColumnMenuItems = () => {
        return [
            createActionColumnMenuItem('edit_house', 'Edit House', EditIcon, onEditOptionClick),
            createActionColumnMenuItem(
                'delete_house',
                'Delete House',
                DeleteIcon,
                onDeleteOptionClick
            ),
            createActionColumnMenuItem(
                'see_house_details',
                'See House Details',
                SeeDetailsIcon,
                () => onSeeHouseDetails()
            ),
            createActionColumnMenuItem(
                'see_house_edit_history',
                'See House Edit History',
                EditHistoryIcon,
                () => onSeeHouseEditHistory()
            ),
            createActionColumnMenuItem(
                'see_house_access',
                'See House Access',
                HouseAccessIcon,
                () => onSeeHouseAccess()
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
