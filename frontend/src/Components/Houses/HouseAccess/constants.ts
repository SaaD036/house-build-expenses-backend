import { HouseAccessType } from '../../../Types/Houses';
import { CustomSelectOption } from '../../Custom/CustomSelect/interfaces';

export const HOUSE_ACCESS_DROPDOWN_OPTIONS: CustomSelectOption<HouseAccessType>[] = [
    {
        value: 'contributor',
        label: 'Contributor',
        description: 'Access as contributor',
    },
    { value: 'viewer', label: 'Viewer', description: 'Access as viewer' },
];
