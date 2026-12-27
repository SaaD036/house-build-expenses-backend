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
import {
    hasContributorLevelAccessToHouse,
    hasCreatorLevelAccessToHouse,
} from '../../../../Utilities/Houses/HouseAccess';
import { UserRole } from '../../../../Constants/Users';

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
        const userAccessToHouse = selectedHouse.accessForLoggedInUser ?? UserRole.USER;
        const isCreator = hasCreatorLevelAccessToHouse(userAccessToHouse, true);
        const isContributor = hasContributorLevelAccessToHouse(userAccessToHouse, true);

        return [
            createActionColumnMenuItem('edit_house', 'Edit House', EditIcon, onEditOptionClick, {
                hide: !isContributor,
            }),
            createActionColumnMenuItem(
                'delete_house',
                'Delete House',
                DeleteIcon,
                onDeleteOptionClick,
                { isDisabled: userAccessToHouse === UserRole.VISITOR, hide: !isCreator }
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
                () => onSeeHouseEditHistory(),
                { hide: !isContributor }
            ),
            createActionColumnMenuItem(
                'see_house_access',
                'See House Access',
                HouseAccessIcon,
                () => onSeeHouseAccess(),
                { hide: !isCreator }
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
