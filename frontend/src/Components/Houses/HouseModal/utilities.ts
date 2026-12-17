import React from 'react';
import { getHouseResourceOptionsByHouseAccess } from '../../../Utilities/Houses/HouseAccess';

import { HouseModalTabKeyType } from './interfaces';
import { MultiTabModalTabItemType } from '../../Custom/CustomModal/MultiTabModal/interfaces';

import { HOUSE_MODAL_TAB } from '../../../Constants/Houses';
import { HouseType } from '../../../Types/Houses';

export const getTabItems = (
    house: HouseType | null,
    getTabContent: (tabKey: HouseModalTabKeyType) => React.ReactNode
) => {
    const tabItems: MultiTabModalTabItemType[] = [];
    const houseModalTabsAsFlatArray = Object.values(HOUSE_MODAL_TAB);
    const availableOptions = getHouseResourceOptionsByHouseAccess(
        house?.accessForLoggedInUser ?? 'creator',
        houseModalTabsAsFlatArray
    );

    availableOptions.forEach((tabItem) =>
        tabItems.push({
            key: tabItem.key,
            label: tabItem.label,
            content: getTabContent(tabItem.key),
        })
    );

    return tabItems;
};
