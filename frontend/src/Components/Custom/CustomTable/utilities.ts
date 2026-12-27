import { IconTypes } from '../../../Types/IconsAndImages';
import { CutomMenuItemsType } from '../CustomMenu/interfaces';
import { CustomTableFilterItemType, CustomTableFilterFormDataType } from './interfaces';

export const createActionColumnMenuItem = (
    key: string,
    label: string,
    Icon: IconTypes,
    onClick: () => void,
    optionalProps: Partial<CutomMenuItemsType> = {}
) => {
    return { key, label, Icon, onClick, ...optionalProps };
};

export const getTableFilterFormInitialData = (filterItems: CustomTableFilterItemType[]) => {
    let tableFilterFormInitialData: CustomTableFilterFormDataType = {};

    filterItems.forEach((item) => {
        tableFilterFormInitialData = {
            ...tableFilterFormInitialData,
            [item.key]: null,
        };
    });

    return tableFilterFormInitialData;
};
