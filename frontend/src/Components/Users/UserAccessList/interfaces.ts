export interface UserAccessItemType {
    id: string | number;
    userName: string;
    role: string;
    grantedByName: string;
    grantedAt: string;
}

export interface UserAccessCardPropsType {
    userAccess: UserAccessItemType;
    onRemove?: (id: string) => void;
}

export interface UserAccessListPropsType {
    houseId: string | number;
}
