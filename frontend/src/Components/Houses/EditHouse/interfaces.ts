import { HouseType } from '../../../Types/Houses';

export interface EditHouseProps {
    houseSlug: string;
    houseDetails?: HouseType | null;
    fetchHouseDetails: (houseSlug: string) => Promise<void>;
}
