import { ReactNode } from 'react';

export interface CustomSelectOption {
    value: string | number;
    label: string;
    description?: string;
    icon?: ReactNode;
    disabled?: boolean;
}

export interface CustomSelectProps {
    id?: string;
    name?: string;
    label?: string;
    value: string | number;
    options: CustomSelectOption[];
    onChange: (value: string | number, option?: CustomSelectOption) => void;
    icon?: ReactNode;
    placeholder?: string;
    disabled?: boolean;
    error?: boolean;
    helperText?: string;
    className?: string;
    fullWidth?: boolean;
}
