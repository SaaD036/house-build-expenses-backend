import React from 'react';

import { UserAccessItemType } from '../../../Types/Users';
import { CustomSelectOption } from '../../Custom/CustomSelect/interfaces';

export interface UserAccessCardPropsType<T extends string = string> {
    userAccess: UserAccessItemType;
    userAccessDropdownItems: CustomSelectOption<T>[];
    onCreateUpdateAccess: (userId: number, accessType: T) => Promise<void>;
    onRemove: (event: React.MouseEvent<HTMLElement>, address: UserAccessItemType) => void;
}

export interface UserAccessListPropsType<T extends string = string> {
    userAccess: UserAccessItemType[];
    userAccessCount: number;
    loadingUsersAccess: boolean;
    userAccessDropdownItems: CustomSelectOption<T>[];
    loadUserAccess: (filter?: any) => Promise<void>;
    onCreateUpdateAccess: (userId: number, accessType: T, page: number) => Promise<void>;
    onRemoveAccess: (accessedUserId: string | number, page: number) => void | Promise<any>;
}
