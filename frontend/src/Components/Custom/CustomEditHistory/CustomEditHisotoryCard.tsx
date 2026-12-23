import React from 'react';
import { Typography, Box } from '@mui/material';

import CustomKeyValueDisplay from '../../Custom/CustomKeyValueDisplay';

import { formatDate } from '../../../Utilities/Date';
import { prepareKeyValuePairForRow } from '../../Custom/CustomKeyValueDisplay/utilities';

import styles from './styles.module.css';
import { CustomEditHisotoryCardPropsType } from './interfaces';

const CustomEditHisotoryCard = (props: CustomEditHisotoryCardPropsType) => {
    const { actionName, field, actionByName, actionAt, newValue, oldValue, shouldRenderAsHtml } =
        props;

    return (
        <Box className={styles.historyItemContainer}>
            <Typography variant="h5" component="h2" className={`text ${styles.historyItemTitle}`}>
                Action Taken: {actionName}
            </Typography>
            <CustomKeyValueDisplay
                keyValueData={[
                    prepareKeyValuePairForRow('Action field', field),
                    prepareKeyValuePairForRow('Action By', actionByName),
                    prepareKeyValuePairForRow(
                        'Action At',
                        formatDate(actionAt, 'm-full-dy-numeric')
                    ),
                    prepareKeyValuePairForRow('New Value', newValue),
                    prepareKeyValuePairForRow('Old Value', oldValue),
                ]}
                shouldRenderAsHtml={shouldRenderAsHtml}
            />
        </Box>
    );
};

export default CustomEditHisotoryCard;
