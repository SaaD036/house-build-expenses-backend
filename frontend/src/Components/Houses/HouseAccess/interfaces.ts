import { HouseAccessType } from '../../../Types/Houses';
import { UserAccessItemType } from '../../../Types/Users';

export type HouseAccessListPropsType = {
    houseId: number | string;
    houseAccess: UserAccessItemType[];
    houseAccessCount: number;
    removeHouseAccessAction: (
        houseId: string | number,
        accessedUserId: string | number
    ) => Promise<boolean>;
    addAccessToHouseAction: (
        houseId: string | number,
        accessData: {
            userId: number;
            accessType: HouseAccessType;
        }
    ) => Promise<boolean>;
    fetchHouseAccessAction: (houseId: string | number, filters?: any) => Promise<boolean>;
};
