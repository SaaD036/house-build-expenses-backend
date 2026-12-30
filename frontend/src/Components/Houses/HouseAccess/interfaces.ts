import { UserAccessItemType } from '../../../Types/Users';

export type HouseAccessListPropsType = {
    houseId: number | string;
    houseAccess: UserAccessItemType[];
    houseAccessCount: number;
    removeHouseAccessAction: (
        houseId: string | number,
        houseAccessId: string | number
    ) => Promise<boolean>;
    fetchHouseAccessAction: (houseId: string | number, filters?: any) => Promise<boolean>;
};
