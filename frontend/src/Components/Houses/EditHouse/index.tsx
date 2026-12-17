import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { FormikHelpers } from 'formik';

import { Box } from '@mui/material';

import CustomErrorMessage from '../../Custom/CustomErrorMessage';
import ButtonSection from '../../Custom/CustomButton/ButtonSection';
import ShimmerLoader from '../../Custom/CustomLoadingItems/ShimmerLoader';

import Form from '../../Custom/Form';
import FormTextInput from '../../Custom/Form/FormComponent/FormTextInput';
import FormNumberInput from '../../Custom/Form/FormComponent/FormNumberInput';
import FormRichTextEditor from '../../Custom/Form/FormComponent/FormRichTextEditor';
import FormImageUploader from '../../Custom/Form/FormComponent/FormImageUploader';

import { hasContributorLevelAccessToHouse } from '../../../Utilities/Houses/HouseAccess';
import { fetchHouseDetails, updateHouseAction } from '../../../Redux/actions/houseAction';

import { EditHouseProps } from './interfaces';
import { ReducerStateType } from '../../../Redux/reducers';

import { UserRole } from '../../../Constants/Users';
import { CREATE_HOUSE_FORM_VALIDATOR, CreateHouseFormValueType } from '../CreateHouse/constants';

import styles from './styles.module.css';

export const EditHouse: React.FC<EditHouseProps> = ({
    houseSlug,
    houseDetails = null,
    fetchHouseDetails,
    updateHouseAction,
    onEditSuccess,
    onEditUnsuccess,
}) => {
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const initialValues: CreateHouseFormValueType = {
        title: houseDetails?.name || '',
        floors: houseDetails?.floorCount || 1,
        description: houseDetails?.description || '',
        addressLine: houseDetails?.address?.addressLine || '',
        area: houseDetails?.address?.area || '',
        upazilla: houseDetails?.address?.upazilla || '',
        district: houseDetails?.address?.district || '',
        image: (houseDetails?.image as unknown as File) || null,
    };

    const onSubmitEditHouseForm = async (
        editHouseFormData: CreateHouseFormValueType,
        formikHelpers: FormikHelpers<object>
    ) => {
        if (!houseDetails?.id) {
            return;
        }

        formikHelpers.setSubmitting(true);
        setIsLoading(true);

        try {
            const isSuccess = await updateHouseAction(houseDetails.id, editHouseFormData);
            formikHelpers.setSubmitting(false);

            if (isSuccess) {
                await onEditSuccess();
            } else {
                onEditUnsuccess();
            }

            setIsLoading(false);
        } catch (error) {
            formikHelpers.setSubmitting(false);
            onEditUnsuccess();
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const loadHouseDetails = async () => {
            setIsLoading(true);
            await fetchHouseDetails(houseSlug);
            setIsLoading(false);
        };

        if (houseSlug) {
            loadHouseDetails();
        }
    }, [houseSlug, fetchHouseDetails]);

    const isFormDisabled = !hasContributorLevelAccessToHouse(
        houseDetails?.accessForLoggedInUser ?? UserRole.USER,
        false
    );

    return (
        <ShimmerLoader loading={isLoading} hasTitle={true} hasText={true} itemCount={5}>
            {houseDetails && (
                <>
                    {isFormDisabled && (
                        <Box marginTop={2} marginBottom={2.5}>
                            <CustomErrorMessage errorMessage="This form is disabled" />
                        </Box>
                    )}
                    <Form
                        key={houseDetails.id || houseSlug}
                        disable={isFormDisabled}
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
                        <FormImageUploader id="image" name="image" />
                        <ButtonSection className={styles.buttonSection}>
                            <button className="button" type="submit" disabled={isFormDisabled}>
                                SUBMIT
                            </button>
                        </ButtonSection>
                    </Form>
                </>
            )}
        </ShimmerLoader>
    );
};

const mapStateToProps = (state: ReducerStateType) => ({
    houseDetails: state.house.house,
});

const mapDispatchToProps = {
    fetchHouseDetails,
    updateHouseAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(EditHouse);
