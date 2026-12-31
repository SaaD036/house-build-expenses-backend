import React from 'react';

import { UserAccessItemType } from '../../../Types/Users';

export interface UserAccessCardPropsType<T extends string = string> {
    userAccess: UserAccessItemType;
    onRemove: (event: React.MouseEvent<HTMLElement>, address: UserAccessItemType) => void;
    onCreateUpdateAccess: (userId: number, accessType: T) => Promise<void>;
}

export interface UserAccessListPropsType<T extends string = string> {
    userAccess: UserAccessItemType[];
    userAccessCount: number;
    loadingUsersAccess: boolean;
    loadUserAccess: (filter?: any) => Promise<void>;
    onCreateUpdateAccess: (userId: number, accessType: T) => Promise<void>;
    onRemoveAccess: (accessedUserId: string | number, page: number) => void | Promise<any>;
}
