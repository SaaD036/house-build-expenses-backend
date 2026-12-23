export type CustomEditHisotoryCardPropsType = {
    actionName: string;
    field: string;
    actionByName: string;
    actionAt: Date;
    newValue?: string;
    oldValue?: string;
    shouldRenderAsHtml?: boolean;
};
