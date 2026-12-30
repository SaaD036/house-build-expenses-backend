import React from 'react';
import { UserAccessItemType } from '../../../Types/Users';

export interface UserAccessCardPropsType {
    userAccess: UserAccessItemType;
    onRemove: (event: React.MouseEvent<HTMLElement>, address: UserAccessItemType) => void;
}

export interface UserAccessListPropsType {
    userAccess: UserAccessItemType[];
    userAccessCount: number;
    loadingUsersAccess: boolean;
    onRemoveAccess: (userAccessId: string | number) => void | Promise<any>;
    loadUserAccess: (filter?: any) => Promise<void>;
}
