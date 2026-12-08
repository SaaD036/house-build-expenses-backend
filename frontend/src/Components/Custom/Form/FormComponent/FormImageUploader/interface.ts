import { CustomImageUploaderPropsType } from '../../../CustomImageUploader/interfaces';

export interface FormImageUploaderProps
    extends Omit<CustomImageUploaderPropsType, 'image' | 'onChange'> {
    id?: string;
    name: string;
    label?: string;
    required?: boolean;
}
