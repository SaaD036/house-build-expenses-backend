import React, { useState } from 'react';

import { Box, Typography, IconButton } from '@mui/material';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';

import CustomSelect from '../../Custom/CustomSelect';
import CustomKeyValueDisplay from '../../Custom/CustomKeyValueDisplay';

import { formatDate } from '../../../Utilities/Date';
import { prepareKeyValuePairForRow } from '../../Custom/CustomKeyValueDisplay/utilities';

import { UserAccessCardPropsType } from './interfaces';
import styles from './styles.module.css';

const UserAccessCard = <T extends string = string>({
    userAccess,
    onRemove,
    onCreateUpdateAccess,
    userAccessDropdownItems,
}: UserAccessCardPropsType<T>) => {
    const { role, accessFor, accessBy, accessAt, accessUpdatedAt } = userAccess;

    const [loading, setLoading] = useState(false);

    const handleAccessUpdate = async (accessTye: T) => {
        setLoading(true);
        await onCreateUpdateAccess(userAccess.accessFor.id, accessTye);
        setLoading(false);
    };

    return (
        <Box className={styles.accessCard}>
            <Box
                className={styles.cardHeader}
                sx={{
                    pointerEvents: loading ? 'none' : 'auto',
                    opacity: loading ? 0.5 : 1,
                    userSelect: loading ? 'none' : 'auto',
                }}
            >
                <Box className={styles.headerLeft}>
                    <Typography className={styles.userName} component="h3">
                        {`${accessFor.firstName} ${accessFor.lastName}`}
                    </Typography>
                    <CustomSelect
                        label="Access"
                        value={role as T}
                        options={userAccessDropdownItems}
                        disabled={loading}
                        loading={loading}
                        onChange={handleAccessUpdate}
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
