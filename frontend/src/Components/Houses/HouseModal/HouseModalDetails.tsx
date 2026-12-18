import React from 'react';

import { Box, Typography } from '@mui/material';

import CustomNotFound from '../../Custom/CustomNotFound';

import styles from './styles.module.css';
import { HouseModalDetailsPropsType } from './interfaces';
import { formatDate } from '../../../Utilities/Date';

const HouseModalDetails = ({ house }: HouseModalDetailsPropsType) => {
    const ownerName =
        `${house?.owner?.firstName || ''} ${house?.owner?.lastName || ''}`.trim() || 'Unknown';
    const editCount = (house as any)?.houseEditHistory?.length ?? 0;

    if (!house) {
        return <CustomNotFound iconSize={80} title="No house found" />;
    }

    return (
        <Box className={styles.container}>
            <Typography variant="h5" component="h2" className={`text ${styles.title}`}>
                {house.name || 'Untitled House'}
            </Typography>
            {house.image ? (
                <Box className={styles.imageContainer}>
                    <img src={house.image} alt={house.name} className={styles.image} />
                </Box>
            ) : (
                <Box className={styles.imagePlaceholder}>
                    <Typography variant="body2" className="text-normal" color="text.secondary">
                        Image
                    </Typography>
                </Box>
            )}
            <Box className={styles.section}>
                <Typography variant="subtitle1" className={`text ${styles.sectionTitle}`}>
                    House Description
                </Typography>
                <Typography
                    variant="body1"
                    className={`text-normal ${styles.detailsDescription}`}
                    color={house.description ? 'text.secondary' : 'text.disabled'}
                    sx={{
                        fontStyle: house.description ? 'normal' : 'italic',
                    }}
                    dangerouslySetInnerHTML={{
                        __html: house.description || 'No description provided',
                    }}
                />
            </Box>
            <Box className={styles.section}>
                <Typography variant="subtitle1" className={`text ${styles.sectionTitle}`}>
                    Address
                </Typography>
                <Box className={styles.metaSection}>
                    <Typography variant="body2" className={styles.metaRow}>
                        <span className={`text-normal ${styles.label}`}>Address Line:</span>
                        <span>{house.address?.addressLine || '-'}</span>
                    </Typography>
                    <Typography variant="body2" className={styles.metaRow}>
                        <span className={`text-normal ${styles.label}`}>Area:</span>
                        <span>{house.address?.area || '-'}</span>
                    </Typography>
                    <Typography variant="body2" className={styles.metaRow}>
                        <span className={`text-normal ${styles.label}`}>Upazilla:</span>
                        <span>{house.address?.upazilla || '-'}</span>
                    </Typography>
                    <Typography variant="body2" className={styles.metaRow}>
                        <span className={`text-normal ${styles.label}`}>District:</span>
                        <span>{house.address?.district || '-'}</span>
                    </Typography>
                </Box>
            </Box>
            <Box className={styles.section}>
                <Typography variant="subtitle1" className={`text ${styles.sectionTitle}`}>
                    Owner
                </Typography>
                <Typography variant="body2" className={`text-normal ${styles.detailsDescription}`}>
                    {ownerName}
                </Typography>
            </Box>
            <Box className={styles.section}>
                <Typography variant="subtitle1" className={`text ${styles.sectionTitle}`}>
                    Other Info
                </Typography>
                <Box className={styles.metaSection}>
                    <Typography variant="body2" className={styles.metaRow}>
                        <span className={`text-normal ${styles.label}`}>Floor count:</span>
                        <span>{house.floorCount ?? '-'}</span>
                    </Typography>
                    <Typography variant="body2" className={styles.metaRow}>
                        <span className={`text-normal ${styles.label}`}>Created at:</span>
                        <span>{formatDate(house.createdAt, 'm-full-dy-numeric')}</span>
                    </Typography>
                    <Typography variant="body2" className={styles.metaRow}>
                        <span className={`text-normal ${styles.label}`}>Total edited:</span>
                        <span>
                            {editCount} time{editCount !== 1 ? 's' : ''}
                        </span>
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
};

export default HouseModalDetails;
