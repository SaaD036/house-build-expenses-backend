import { ReactNode } from 'react';

export interface CustomSelectOption<T extends string = string> {
    value: T;
    label: string;
    description?: string;
    icon?: ReactNode;
    disabled?: boolean;
}

export interface CustomSelectProps<T extends string = string> {
    id?: string;
    name?: string;
    label?: string;
    value: T;
    options: CustomSelectOption<T>[];
    onChange: (value: T, option?: CustomSelectOption<T>) => void;
    icon?: ReactNode;
    placeholder?: string;
    disabled?: boolean;
    error?: boolean;
    helperText?: string;
    className?: string;
    fullWidth?: boolean;
    loading?: boolean;
}
