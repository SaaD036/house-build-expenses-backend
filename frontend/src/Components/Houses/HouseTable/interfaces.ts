import { HouseType } from '../../../Types/Houses';

export type HouseTablePopersPropsType = {
    selectedHouse: HouseType;
    setSelectedHouse: (house: HouseType | null) => void;
    actionColumMenuAnchorEl: HTMLElement | null;
    setActionColumMenuAnchorEl: (el: HTMLElement | null) => void;
    onEditHouse?: (house: HouseType) => void;
    onDeleteHouse?: (house: HouseType) => void;
    onSeeHouseDetails?: (house: HouseType) => void;
    onSeeHouseEditHistory?: (house: HouseType) => void;
    onSeeHouseAccess?: (house: HouseType) => void;
};

export type HouseTableActionColumnPropsType = {
    selectedHouse: HouseType;
    actionColumMenuAnchorEl: HTMLElement | null;
    setActionColumMenuAnchorEl: (el: HTMLElement | null) => void;
    onEditHouse?: (house: HouseType) => void;
};
