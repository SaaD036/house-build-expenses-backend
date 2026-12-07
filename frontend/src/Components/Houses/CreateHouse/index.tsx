import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { FormikHelpers } from 'formik';

import CardContainer from '../../CardContainer';
import CustomErrorMessage from '../../Custom/CustomErrorMessage';
import ButtonSection from '../../Custom/CustomButton/ButtonSection';
import TabComponentLoader from '../../Custom/CustomLoadingItems/TabComponentLoader';

import Form from '../../Custom/Form';
import FormTextInput from '../../Custom/Form/FormComponent/FormTextInput';
import FormNumberInput from '../../Custom/Form/FormComponent/FormNumberInput';
import FormRichTextEditor from '../../Custom/Form/FormComponent/FormRichTextEditor';

import { createHouseAction, fetchCreatedHouseCount } from '../../../Redux/actions/houseAction';

import {
    CREATE_HOUSE_FORM_VALIDATOR,
    INITIAL_CREATE_HOUSE_VALUES,
    CreateHouseFormValues,
} from './constants';

import styles from './styles.module.css';
import { ReducerStateType } from '../../../Redux/reducers';
import CustomImageUploader from '../../Custom/CustomImageUploader';

export interface CreateHouseProps {
    createdHouseCount?: number | null;
    fetchCreatedHouseCount: () => Promise<void>;
    createHouseAction: (createExpenseFormData: CreateHouseFormValues) => Promise<boolean>;
}

export const CreateHouse: React.FC<CreateHouseProps> = ({
    createdHouseCount = null,
    createHouseAction,
    fetchCreatedHouseCount,
}) => {
    const [isLoading, setIsLoading] = useState(false);
    const [image, setImage] = useState<File | null>(null);

    const hasReachedLimit = createdHouseCount !== null && createdHouseCount >= 2;

    const onSubmitCreateExpenseForm = async (
        createExpenseFormData: CreateHouseFormValues,
        formikHelpers: FormikHelpers<object>
    ) => {
        setIsLoading(true);
        const houseCreateActionResponse = await createHouseAction(createExpenseFormData);
        setIsLoading(false);

        if (houseCreateActionResponse) {
            formikHelpers.resetForm();
        }
    };

    useEffect(() => {
        const loadCreatedHouseCount = async () => {
            setIsLoading(true);
            await fetchCreatedHouseCount();
            setIsLoading(false);
        };

        loadCreatedHouseCount();
    }, [fetchCreatedHouseCount]);

    return (
        <div style={{ display: 'grid', gap: '25px' }}>
            {isLoading && <TabComponentLoader />}
            <CardContainer title="Create House" />
            {hasReachedLimit && (
                <CustomErrorMessage errorMessage="You already have created two houses" />
            )}
            <CardContainer>
                <Form
                    disable={hasReachedLimit}
                    initialValue={INITIAL_CREATE_HOUSE_VALUES}
                    validationObject={CREATE_HOUSE_FORM_VALIDATOR}
                    onSubmit={onSubmitCreateExpenseForm}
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
                            <FormTextInput
                                id="addressLine"
                                name="addressLine"
                                label="Address line"
                            />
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
                    <CustomImageUploader image={image} onChange={(img) => setImage(img)} />
                    <ButtonSection className={styles.buttonSection}>
                        <button className="button" type="submit" disabled={hasReachedLimit}>
                            SUBMIT
                        </button>
                    </ButtonSection>
                </Form>
            </CardContainer>
        </div>
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    createdHouseCount: state.house.createdHouseCount,
});

const mapDispatchToProps = {
    fetchCreatedHouseCount,
    createHouseAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateHouse);
