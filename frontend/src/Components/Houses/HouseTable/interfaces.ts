import { HouseType } from '../../../Types/Houses';

export type HouseTablePopersPropsType = {
    selectedHouse: HouseType;
    setSelectedHouse: (house: HouseType | null) => void;
    actionColumMenuAnchorEl: HTMLElement | null;
    setActionColumMenuAnchorEl: (el: HTMLElement | null) => void;
    onEditHouse?: (house: HouseType) => void;
    onDeleteHouse?: (house: HouseType) => void;
    loadHouseData: (filters: any) => Promise<void>;
    onSeeHouseDetails?: (house: HouseType) => void;
    onSeeHouseEditHistory?: (house: HouseType) => void;
    onSeeHouseAccess?: (house: HouseType) => void;
    deleteHouseAction: (houseId: string | number) => Promise<boolean>;
};

export type HouseTableActionColumnPropsType = {
    selectedHouse: HouseType;
    actionColumMenuAnchorEl: HTMLElement | null;
    setActionColumMenuAnchorEl: (el: HTMLElement | null) => void;
    onEditOptionClick: () => void;
    onDeleteOptionClick: () => void;
    onSeeDetailsOptionClick?: () => void;
    onSeeEditHistoryOptionClick?: () => void;
    onSeeAccessOptionClick?: () => void;
};
