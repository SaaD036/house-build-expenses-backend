import { HouseType } from '../../../Types/Houses';
import { HOUSE_MODAL_TAB } from '../../../Constants/Houses';

export type HouseModalTabKeyType =
    | (typeof HOUSE_MODAL_TAB)[keyof typeof HOUSE_MODAL_TAB]['key']
    | undefined;

export type HouseModalPropType = {
    house: HouseType | null;
    houseModalTabKey: HouseModalTabKeyType;
    onCloseModal: () => void;
};

export type HouseModalDetailsPropsType = {
    house: HouseType | null;
};

