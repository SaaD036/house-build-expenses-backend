import React, { useState, useEffect, useRef, ChangeEvent } from 'react';
import { Box, Button, IconButton, LinearProgress, Stack, Typography } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CloseIcon from '@mui/icons-material/Close';
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined';

import CustomTooltip from '../CustomTooltip';
import { CustomImageUploaderPropsType } from './interfaces';

const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const size = parseFloat((bytes / Math.pow(k, i)).toFixed(1));
    return `${size} ${sizes[i]}`;
};

const CustomImageUploader = (props: CustomImageUploaderPropsType) => {
    const {
        image,
        onChange,
        alignment,
        tooltip = 'Upload Image',
        disabled = false,
        accept = 'image/*',
    } = props;

    const fileInputRef = useRef<HTMLInputElement>(null);

    const [progress, setProgress] = useState<number | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];

        if (!selectedFile) {
            return;
        }

        setIsProcessing(true);
        setProgress(0);

        const reader = new FileReader();

        reader.onprogress = (e) => {
            if (e.lengthComputable) {
                const percent = Math.round((e.loaded / e.total) * 100);
                setProgress(percent);
            }
        };

        reader.onload = () => {
            setProgress(100);
            setIsProcessing(false);
            onChange(selectedFile);
        };

        reader.onerror = () => {
            setIsProcessing(false);
            setProgress(null);
        };

        reader.readAsDataURL(selectedFile);
    };

    const handleRemove = (event: React.MouseEvent) => {
        event.stopPropagation();

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }

        setIsProcessing(false);
        setProgress(null);

        onChange(null);
    };

    const handleButtonClick = () => {
        if (fileInputRef.current && !disabled) {
            fileInputRef.current.click();
        }
    };

    const showProgress = isProcessing && progress !== null && progress < 100;

    useEffect(() => {
        if (!image) {
            setPreviewUrl(null);
            return;
        }

        if (typeof image === 'string') {
            setPreviewUrl(image);
            return;
        }

        if (image instanceof File) {
            const objectUrl = URL.createObjectURL(image);
            setPreviewUrl(objectUrl);

            return () => {
                URL.revokeObjectURL(objectUrl);
            };
        }
    }, [image]);

    return (
        <Stack
            direction={{
                xs: 'column',
                sm: alignment === 'vertical' ? 'column' : 'row',
            }}
            spacing={2}
            alignItems={{
                xs: 'stretch',
                sm: alignment === 'vertical' ? 'stretch' : 'flex-start',
            }}
            sx={{ width: '100%' }}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept={accept}
                disabled={disabled}
                style={{ display: 'none' }}
                onChange={handleFileChange}
            />
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: {
                        xs: 'center',
                        sm: alignment === 'vertical' ? 'center' : 'flex-start',
                    },
                }}
            >
                <CustomTooltip title={tooltip}>
                    <span>
                        <Button
                            variant="outlined"
                            disabled={disabled}
                            onClick={handleButtonClick}
                            startIcon={<CloudUploadIcon />}
                            sx={{
                                borderColor: '#158901',
                                color: '#158901',
                                textTransform: 'none',
                                fontWeight: 500,
                                whiteSpace: 'nowrap',
                                '&:hover': {
                                    borderColor: '#158901',
                                    bgcolor: 'rgba(21, 137, 1, 0.04)',
                                },
                                '&.Mui-disabled': {
                                    borderColor: 'action.disabledBackground',
                                    color: 'action.disabled',
                                },
                            }}
                        >
                            Upload Image
                        </Button>
                    </span>
                </CustomTooltip>
            </Box>
            <Box sx={{ flex: 1, width: '100%' }}>
                {showProgress && (
                    <Box sx={{ width: '100%', mb: 1 }}>
                        <Typography
                            variant="caption"
                            sx={{
                                display: 'block',
                                textAlign: 'center',
                                color: '#158901',
                                fontWeight: 600,
                                mb: 0.5,
                            }}
                        >
                            {`${progress}%`}
                        </Typography>
                        <LinearProgress
                            variant="determinate"
                            value={progress ?? 0}
                            sx={{
                                height: 6,
                                borderRadius: 3,
                                bgcolor: 'rgba(21, 137, 1, 0.15)',
                                '& .MuiLinearProgress-bar': {
                                    bgcolor: '#158901',
                                    borderRadius: 3,
                                },
                            }}
                        />
                    </Box>
                )}
                <Box
                    sx={{
                        position: 'relative',
                        height: 160,
                        width: '100%',
                        border: '1.5px solid #158901',
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: '#fafafa',
                        overflow: 'hidden',
                    }}
                >
                    {previewUrl ? (
                        <>
                            <Box
                                component="img"
                                src={previewUrl}
                                alt="Preview"
                                sx={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    p: 1,
                                }}
                            />
                            <IconButton
                                size="small"
                                disabled={disabled}
                                onClick={handleRemove}
                                sx={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    bgcolor: 'rgba(255, 255, 255, 0.85)',
                                    boxShadow: 1,
                                    '&:hover': {
                                        bgcolor: 'rgba(255, 255, 255, 1)',
                                    },
                                    '&.Mui-disabled': {
                                        bgcolor: 'rgba(255, 255, 255, 0.5)',
                                    },
                                }}
                            >
                                <CloseIcon fontSize="small" sx={{ color: '#d32f2f' }} />
                            </IconButton>
                        </>
                    ) : (
                        <Stack
                            alignItems="center"
                            justifyContent="center"
                            spacing={0.5}
                            sx={{ p: 2, textAlign: 'center' }}
                        >
                            <ImageOutlinedIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
                            <Typography variant="body2" color="text.secondary">
                                No image selected (JPG, PNG, WEBP)
                            </Typography>
                        </Stack>
                    )}
                </Box>
                {image instanceof File && (
                    <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                            display: 'block',
                            textAlign: 'center',
                            mt: 0.75,
                            wordBreak: 'break-all',
                        }}
                    >
                        {`${image.name} - ${formatFileSize(image.size)}`}
                    </Typography>
                )}
            </Box>
        </Stack>
    );
};

export default CustomImageUploader;
