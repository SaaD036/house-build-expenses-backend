import React from 'react';

import { Box, Typography, IconButton } from '@mui/material';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';

import CustomKeyValueDisplay from '../../Custom/CustomKeyValueDisplay';

import { formatDate } from '../../../Utilities/Date';
import { prepareKeyValuePairForRow } from '../../Custom/CustomKeyValueDisplay/utilities';

import { UserAccessCardPropsType } from './interfaces';
import styles from './styles.module.css';
import CustomSelect from '../../Custom/CustomSelect';

const UserAccessCard = ({ userAccess, onRemove }: UserAccessCardPropsType) => {
    const { role, accessFor, accessBy, accessAt, accessUpdatedAt } = userAccess;

    return (
        <Box className={styles.accessCard}>
            <Box className={styles.cardHeader}>
                <Box className={styles.headerLeft}>
                    <Typography className={styles.userName} component="h3">
                        {`${accessFor.firstName} ${accessFor.lastName}`}
                    </Typography>
                    <CustomSelect
                        label="Access"
                        value={role}
                        options={[
                            {
                                value: 'contributor',
                                label: 'Contributor',
                                description: 'Access as contributor',
                            },
                            { value: 'viewer', label: 'Viewer' },
                        ]}
                        onChange={() => {}}
                    />
                </Box>
                <IconButton
                    className={styles.closeButton}
                    size="small"
                    aria-label="Remove access"
                    onClick={(event: React.MouseEvent<HTMLElement>) => onRemove(event, userAccess)}
                >
                    <HighlightOffIcon />
                </IconButton>
            </Box>
            <Box className={styles.cardDetails}>
                <CustomKeyValueDisplay
                    keyValueData={[
                        prepareKeyValuePairForRow(
                            'Access Granted by',
                            `${accessBy.firstName} ${accessBy.lastName}`
                        ),
                        prepareKeyValuePairForRow(
                            'Access Granted at',
                            formatDate(accessAt, 'm-full-dy-numeric')
                        ),
                        prepareKeyValuePairForRow(
                            'Access Last Updated at',
                            formatDate(accessUpdatedAt ?? accessAt, 'm-full-dy-numeric')
                        ),
                    ]}
                />
            </Box>
        </Box>
    );
};

export default UserAccessCard;
