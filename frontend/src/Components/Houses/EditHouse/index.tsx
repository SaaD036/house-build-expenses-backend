import React from 'react';
import { FormikHelpers } from 'formik';

import ButtonSection from '../../Custom/CustomButton/ButtonSection';

import Form from '../../Custom/Form';
import FormTextInput from '../../Custom/Form/FormComponent/FormTextInput';
import FormNumberInput from '../../Custom/Form/FormComponent/FormNumberInput';
import FormRichTextEditor from '../../Custom/Form/FormComponent/FormRichTextEditor';
import FormImageUploader from '../../Custom/Form/FormComponent/FormImageUploader';

import { HouseType } from '../../../Types/Houses';
import { CREATE_HOUSE_FORM_VALIDATOR, CreateHouseFormValueType } from '../CreateHouse/constants';

import styles from './styles.module.css';

export interface EditHouseProps {
    house: HouseType;
    disableForm?: boolean;
}

export const EditHouse: React.FC<EditHouseProps> = ({ house, disableForm = false }) => {
    const initialValues: CreateHouseFormValueType = {
        title: house.name || '',
        floors: house.floorCount || 1,
        description: house.description || '',
        addressLine: house.address?.addressLine || '',
        area: house.address?.area || '',
        upazilla: house.address?.upazilla || '',
        district: house.address?.district || '',
        image: (house.image as unknown as File) || null,
    };

    const onSubmitEditHouseForm = async (
        editHouseFormData: CreateHouseFormValueType,
        formikHelpers: FormikHelpers<object>
    ) => {
        console.log('SaaD : ', editHouseFormData, ' : House : ', house);
    };

    return (
        <Form
            disable={disableForm}
            initialValue={initialValues}
            validationObject={CREATE_HOUSE_FORM_VALIDATOR}
            onSubmit={onSubmitEditHouseForm}
        >
            <div className={styles.formRow}>
                <div className={styles.flex3}>
                    <FormTextInput id="title" name="title" label="Title" />
                </div>
                <div className={styles.flex1}>
                    <FormNumberInput id="floors" name="floors" label="Floors" min={1} />
                </div>
            </div>
            <div className={styles.formRow}>
                <FormRichTextEditor
                    id="description"
                    name="description"
                    label="Description"
                    placeholder="Enter description..."
                    minHeight={150}
                />
            </div>
            <div className={styles.formRow}>
                <div className={styles.flex1}>
                    <FormTextInput id="addressLine" name="addressLine" label="Address line" />
                </div>
                <div className={styles.flex1}>
                    <FormTextInput id="area" name="area" label="Area" />
                </div>
            </div>
            <div className={styles.formRow}>
                <div className={styles.flex1}>
                    <FormTextInput id="upazilla" name="upazilla" label="Upazilla" />
                </div>
                <div className={styles.flex1}>
                    <FormTextInput id="district" name="district" label="District" />
                </div>
            </div>
            <FormImageUploader id="image" name="image" />
            <ButtonSection className={styles.buttonSection}>
                <button className="button" type="submit" disabled={disableForm}>
                    SUBMIT
                </button>
            </ButtonSection>
        </Form>
    );
};

export default EditHouse;
