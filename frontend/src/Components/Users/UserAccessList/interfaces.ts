import { UserAccessItemType } from '../../../Types/Users';

export interface UserAccessCardPropsType {
    userAccess: UserAccessItemType;
    onRemove?: (id: string) => void;
}

export interface UserAccessListPropsType {
    houseId: string | number;
    houseAccess: UserAccessItemType[];
    houseAccessCount: number;
    fetchHouseAccessAction: (houseId: string | number, filters: any) => Promise<boolean>;
}
