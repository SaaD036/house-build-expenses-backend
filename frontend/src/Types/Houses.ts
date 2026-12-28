/* eslint-disable max-len */
import { UserRoleType, UserType } from './Users';
import { HOUSE_ACCESS_TYPE } from '../Constants/Houses';

import { EditHistoryType } from './';
import { MultiTabModalTabItemType } from '../Components/Custom/CustomModal/MultiTabModal/interfaces';

export type HouseAccessType = (typeof HOUSE_ACCESS_TYPE)[keyof typeof HOUSE_ACCESS_TYPE];
export type HouseAccessForLoggedInUserType =
    | HouseAccessType
    | Extract<UserRoleType, 'admin' | 'visitor' | 'user'>;

export type HouseAddressType = {
    area: string;
    district: string;
    upazilla: string;
    addressLine: string;
};

export type HouseEditHistoryType = EditHistoryType;

export type HouseUserType = Pick<UserType, 'id' | 'firstName' | 'lastName'>;

export type HouseType = {
    id: number;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    slug: string;
    address: HouseAddressType;
    floorCount: number;
    isApproved: boolean;
    owner: HouseUserType;
    accessForLoggedInUser?: HouseAccessForLoggedInUserType;
    description: string | null;
    image: string | null;
};

export type HouseModalTabType = Record<
    string,
    MultiTabModalTabItemType & {
        role: Extract<HouseAccessForLoggedInUserType, 'creator' | 'contributor' | 'viewer'>;
    }
>;
