import React from 'react';

import { Box, Typography } from '@mui/material';

import HouseAddressRow from '../HouseAddressRow';
import CustomNotFound from '../../Custom/CustomNotFound';

import { formatDate } from '../../../Utilities/Date';

import styles from './styles.module.css';
import { HouseModalDetailsPropsType } from './interfaces';

const HouseModalDetails = ({ house }: HouseModalDetailsPropsType) => {
    if (!house) {
        return <CustomNotFound iconSize={80} title="No house found" />;
    }

    const ownerName =
        `${house.owner?.firstName || ''} ${house.owner?.lastName || ''}`.trim() || 'Unknown';
    const editCount = (house as any)?.houseEditHistory?.length ?? 0;

    return (
        <Box className={styles.container}>
            <Typography variant="h5" component="h2" className={`text ${styles.title}`}>
                {house.name || 'Untitled House'}
            </Typography>
            {house.image ? (
                <Box className={styles.imageContainer} sx={{ marginTop: '20px' }}>
                    <img src={house.image} alt={house.name} className={styles.image} />
                </Box>
            ) : (
                <Box className={styles.imagePlaceholder} sx={{ marginTop: '20px' }}>
                    <Typography variant="body2" className="text-normal" color="text.secondary">
                        Image
                    </Typography>
                </Box>
            )}
            <Box sx={{ marginTop: '30px' }}>
                <Typography variant="subtitle1" className={styles.sectionTitle}>
                    House Description
                </Typography>
                <Typography
                    variant="body1"
                    className={`text-normal ${styles.detailsDescription}`}
                    dangerouslySetInnerHTML={{
                        __html: house.description ?? 'No house description available',
                    }}
                />
            </Box>
            <Box sx={{ marginTop: '30px' }}>
                <Typography variant="subtitle1" className={styles.sectionTitle}>
                    Address
                </Typography>
                <HouseAddressRow houseAddress={house.address} />
            </Box>
            <Box sx={{ marginTop: '30px' }}>
                <Typography variant="subtitle1" className={styles.sectionTitle}>
                    Owner
                </Typography>
                <Typography variant="body2" className={`text-normal ${styles.detailsDescription}`}>
                    {ownerName}
                </Typography>
            </Box>

            {/* Other Info */}
            <Box sx={{ marginTop: '30px' }}>
                <Typography variant="subtitle1" className={styles.sectionTitle}>
                    Other Info
                </Typography>
                <Box className={styles.metaSection} sx={{ marginTop: '8px' }}>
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
