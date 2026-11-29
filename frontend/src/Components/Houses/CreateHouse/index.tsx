import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { FormikHelpers } from 'formik';

import CardContainer from '../../CardContainer';
import CustomErrorMessage from '../../Custom/CustomErrorMessage';
import ButtonSection from '../../Custom/CustomButton/ButtonSection';

import Form from '../../Custom/Form';
import FormTextInput from '../../Custom/Form/FormComponent/FormTextInput';
import FormNumberInput from '../../Custom/Form/FormComponent/FormNumberInput';
import FormRichTextEditor from '../../Custom/Form/FormComponent/FormRichTextEditor';

import { fetchCreatedHouseCount } from '../../../Redux/actions/houseAction';

import {
    CREATE_HOUSE_FORM_VALIDATOR,
    INITIAL_CREATE_HOUSE_VALUES,
    CreateHouseFormValues,
} from './constants';

import styles from './styles.module.css';
import { ReducerStateType } from '../../../Redux/reducers';
import TabComponentLoader from '../../Custom/CustomLoadingItems/TabComponentLoader';

export interface CreateHouseProps {
    createdHouseCount?: number | null;
    fetchCreatedHouseCount: () => Promise<void>;
}

export const CreateHouse: React.FC<CreateHouseProps> = ({
    createdHouseCount = null,
    fetchCreatedHouseCount,
}) => {
    const [isLoading, setIsLoading] = useState(false);

    const hasReachedLimit = createdHouseCount !== null && createdHouseCount >= 2;

    const onSubmitCreateExpenseForm = async (
        createExpenseFormData: CreateHouseFormValues,
        formikHelpers: FormikHelpers<object>
    ) => {};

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
                <div style={hasReachedLimit ? { pointerEvents: 'none' } : undefined}>
                    <Form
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
                        <ButtonSection className={styles.buttonSection}>
                            <button className="button" type="submit" disabled={hasReachedLimit}>
                                SUBMIT
                            </button>
                        </ButtonSection>
                    </Form>
                </div>
            </CardContainer>
        </div>
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    createdHouseCount: state.house.createdHouseCount,
});

const mapDispatchToProps = {
    fetchCreatedHouseCount,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateHouse);
