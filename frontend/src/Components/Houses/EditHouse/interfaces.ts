import { HouseType } from '../../../Types/Houses';
import { CreateHouseFormValueType } from '../CreateHouse/constants';

export interface EditHouseProps {
    houseSlug: string;
    houseDetails?: HouseType | null;
    onEditSuccess: () => Promise<void>;
    onEditUnsuccess: () => void;
    fetchHouseDetails: (houseSlug: string) => Promise<void>;
    updateHouseAction: (
        houseId: string | number,
        houseFormData: CreateHouseFormValueType
    ) => Promise<boolean>;
}
