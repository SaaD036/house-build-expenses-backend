import React from 'react';
import { UserAccessItemType } from '../../../Types/Users';

export interface UserAccessCardPropsType {
    userAccess: UserAccessItemType;
    onRemove: (event: React.MouseEvent<HTMLElement>, address: UserAccessItemType) => void;
}

export interface UserAccessListPropsType {
    houseId: string | number;
    houseAccess: UserAccessItemType[];
    houseAccessCount: number;
    fetchHouseAccessAction: (houseId: string | number, filters: any) => Promise<boolean>;
    onRemove?: (id: string | number) => void | Promise<any>;
}
