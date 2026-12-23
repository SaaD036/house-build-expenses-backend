export type CurrentViewType = 'card' | 'table';

export type CreateUpdateActionMethodReturnType = 'success' | 'fail';

export type UserAccessRoleType = 'all' | 'admin' | 'user';

export type CreatorEditorShortType = {
    creatorId: number;
    firstName: string;
    lastName: string;
};

export type EditHistoryType = {
    task_type: string;
    task_at: Date;
    field: string;
    new_value?: string;
    old_value?: string;
    editor: CreatorEditorShortType;
};
