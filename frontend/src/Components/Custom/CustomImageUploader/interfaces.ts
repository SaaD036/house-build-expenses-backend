export interface CustomImageUploaderPropsType {
    image: File | string | null;
    onChange: (file: File | null) => void;
    alignment?: 'horizontal' | 'vertical';
    tooltip?: string;
    disabled?: boolean;
    accept?: string;
}
