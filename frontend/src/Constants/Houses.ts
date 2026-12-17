import { HouseModalTabType } from '../Types/Houses';

export const HOUSE_ACCESS_TYPE = {
    CREATOR: 'creator',
    VIEWER: 'viewer',
    CONTRIBUTOR: 'contributor',
} as const;

export const HOUSE_MODAL_TAB = {
    DETAILS: {
        key: 'details',
        label: 'Details',
        content: '',
        role: 'viewer',
    },
    EDIT_HISTORY: {
        key: 'edit_history',
        label: 'Edit History',
        content: '',
        role: 'contributor',
    },
    ACCESS_LIST: {
        key: 'access_list',
        label: 'Access List',
        content: '',
        role: 'creator',
    },
} as const satisfies HouseModalTabType;
