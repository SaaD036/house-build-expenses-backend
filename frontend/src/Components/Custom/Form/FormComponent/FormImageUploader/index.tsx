import React from 'react';
import { useField } from 'formik';
import { Box, Typography } from '@mui/material';

import CustomImageUploader from '../../../CustomImageUploader';

import { FormImageUploaderProps } from './interface';
import { DEFAULT_ACCEPT, DEFAULT_TOOLTIP } from './constants';
import styles from './styles.module.css';

const FormImageUploader: React.FC<FormImageUploaderProps> = ({
    id,
    name,
    label,
    required = false,
    alignment,
    tooltip = DEFAULT_TOOLTIP,
    disabled = false,
    accept = DEFAULT_ACCEPT,
    ...rest
}) => {
    const [field, meta, helpers] = useField(name);

    const isError = Boolean(meta.touched && meta.error);
    const errorMessage = isError ? meta.error : '';

    const handleChange = (file: File | null) => {
        helpers.setValue(file);
        helpers.setTouched(true, false);
    };

    return (
        <Box className={styles.container} id={id}>
            {label && (
                <Typography variant="body2" className={isError ? styles.labelError : styles.label}>
                    {label}
                    {required && <span className={styles.requiredAsterisk}>*</span>}
                </Typography>
            )}
            <CustomImageUploader
                image={field.value ?? null}
                onChange={handleChange}
                alignment={alignment}
                tooltip={tooltip}
                disabled={disabled}
                accept={accept}
                {...rest}
            />
            {isError && errorMessage && (
                <Typography variant="caption" className={styles.errorMessage}>
                    {errorMessage}
                </Typography>
            )}
        </Box>
    );
};

export default FormImageUploader;
