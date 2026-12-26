import React, { useState } from 'react';

import Box from '@mui/material/Box';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';

import UserAccessCard from './UserAccessCard';

import { UserAccessItemType, UserAccessListPropsType } from './interfaces';

import styles from './styles.module.css';
import CustomNotFound from '../../Custom/CustomNotFound';

const UserAccessList = ({ houseId }: UserAccessListPropsType) => {
    const [accessList, setAccessList] = useState<UserAccessItemType[]>([]);

    const handleRemoveAccess = (id: string) => {
        setAccessList((prevList) => prevList.filter((item) => item.id !== id));
    };

    if (accessList.length === 0) {
        return (
            <CustomNotFound
                title="No access for this house is granted yet"
                Icon={AccessibilityNewIcon}
                iconSize={100}
            />
        );
    }

    return (
        <Box className={styles.listContainer}>
            {accessList.map((access) => (
                <UserAccessCard key={access.id} userAccess={access} onRemove={handleRemoveAccess} />
            ))}
        </Box>
    );
};

export default UserAccessList;
