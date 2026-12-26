import React from 'react';

import { Box, Typography, IconButton } from '@mui/material';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';

import CustomKeyValueDisplay from '../../Custom/CustomKeyValueDisplay';

import { formatDate } from '../../../Utilities/Date';
import { prepareKeyValuePairForRow } from '../../Custom/CustomKeyValueDisplay/utilities';

import { UserAccessCardPropsType } from './interfaces';
import styles from './styles.module.css';

const UserAccessCard = ({ userAccess, onRemove }: UserAccessCardPropsType) => {
    const { userName, role, grantedByName, grantedAt } = userAccess;

    const handleRemove = () => {};

    return (
        <Box className={styles.accessCard}>
            <Box className={styles.cardHeader}>
                <Box className={styles.headerLeft}>
                    <Typography className={styles.userName} component="h3">
                        {userName}
                    </Typography>
                    <Box className={styles.roleChip}>{role}</Box>
                </Box>
                <IconButton
                    className={styles.closeButton}
                    size="small"
                    aria-label="Remove access"
                    onClick={handleRemove}
                >
                    <HighlightOffIcon />
                </IconButton>
            </Box>
            <Box className={styles.cardDetails}>
                <CustomKeyValueDisplay
                    keyValueData={[
                        prepareKeyValuePairForRow('Access Granted by', grantedByName),
                        prepareKeyValuePairForRow(
                            'Access Granted at:',
                            formatDate(grantedAt, 'm-full-dy-numeric')
                        ),
                    ]}
                />
            </Box>
        </Box>
    );
};

export default UserAccessCard;
