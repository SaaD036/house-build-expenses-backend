import { getHouseResourceOptionsByHouseAccess } from './HouseAccess';

import { HouseType } from '../../Types/Houses';
// eslint-disable-next-line max-len
import { MultiTabModalTabItemType } from '../../Components/Custom/CustomModal/MultiTabModal/interfaces';

export const getMultiTabModalTabItemsForHouseResource = <T, E>(
    house: HouseType | null,
    modalTabs: E[],
    getTabContent: (tabKey: T) => React.ReactNode
) => {
    const tabItems: MultiTabModalTabItemType[] = [];
    const availableOptions = getHouseResourceOptionsByHouseAccess(
        house?.accessForLoggedInUser ?? 'creator',
        modalTabs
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
