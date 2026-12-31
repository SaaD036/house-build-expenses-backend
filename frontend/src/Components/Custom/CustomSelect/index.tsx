import React, { useMemo, useState } from 'react';
import {
    Box,
    Typography,
    FormControl,
    Select,
    MenuItem,
    FormHelperText,
    SelectChangeEvent,
} from '@mui/material';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import Check from '@mui/icons-material/Check';

import { CustomSelectProps, CustomSelectOption } from './interfaces';
import styles from './styles.module.css';
import AtomicComponentLoader from '../CustomLoadingItems/AtomicComponentLoader';

const CustomSelect = <T extends string = string>({
    id,
    name,
    label,
    value,
    options,
    onChange,
    icon,
    loading,
    placeholder = 'Select an option',
    disabled = false,
    error = false,
    helperText,
    className,
    fullWidth = true,
}: CustomSelectProps<T>) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const selectedOption: CustomSelectOption<T> | undefined = options.find(
        (option) => option.value === value
    );

    const displayedIcon = selectedOption?.icon ?? icon;

    const selectSx = useMemo(
        () => ({
            borderRadius: '10px',
            backgroundColor: '#ffffff',
            '& .MuiOutlinedInput-notchedOutline': {
                borderColor: isOpen ? '#158901' : '#d1d5db',
                borderWidth: isOpen ? '1.5px' : '1px',
                transition: 'border-color 0.2s ease-in-out, border-width 0.2s ease-in-out',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: isOpen ? '#158901' : '#9ca3af',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#158901',
                borderWidth: '1.5px',
            },
            '& .MuiSelect-select': {
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
            },
        }),
        [isOpen]
    );

    const handleChange = (event: SelectChangeEvent<T>) => {
        const selectedValue = event.target.value as T;
        const foundOption = options.find((opt) => opt.value === selectedValue);
        onChange(selectedValue, foundOption);
    };

    const CustomArrowOrLoadingIcon = (
        iconProps: React.ComponentProps<typeof KeyboardArrowDown>
    ) => {
        if (loading) {
            return (
                <div style={{ padding: '5px 8px 3px 3px' }}>
                    <AtomicComponentLoader size={selectedOption?.description ? 30 : 22} />
                </div>
            );
        }

        return (
            <KeyboardArrowDown
                {...iconProps}
                className={`
                ${styles.arrowIcon}
                ${isOpen ? styles.arrowIconOpen : ''}
                ${iconProps.className || ''}
            `}
            />
        );
    };

    const renderSelectedValue = () => {
        return (
            <Box className={styles.renderValueBox}>
                {displayedIcon && (
                    <Box className={isOpen ? styles.iconWrapperFocused : styles.iconWrapper}>
                        {displayedIcon}
                    </Box>
                )}
                {selectedOption ? (
                    <Box className={styles.textStack}>
                        <Typography className={styles.title}>{selectedOption.label}</Typography>
                        {selectedOption.description && (
                            <Typography className={styles.description}>
                                {selectedOption.description}
                            </Typography>
                        )}
                    </Box>
                ) : (
                    <Typography className={styles.placeholder}>{placeholder}</Typography>
                )}
            </Box>
        );
    };

    const renderSelectOptions = (option: CustomSelectOption<T>) => {
        const isSelected = option.value === value;
        const classNameMenuItem = `
            ${styles.menuItem} ${isSelected ? styles.menuItemSelected : ''}
        `;
        const classNameLabel = `
            ${styles.title} ${isSelected ? styles.selectedTitle : ''}
            `;
        const classNameDescription = `
            ${styles.description} ${isSelected ? styles.selectedDescription : ''}
        `;

        return (
            <MenuItem
                key={`${option.value}`}
                value={option.value}
                disabled={option.disabled}
                className={classNameMenuItem}
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        overflow: 'hidden',
                        flexGrow: 1,
                    }}
                >
                    {option.icon && (
                        <Box
                            sx={{
                                mr: 1.5,
                                display: 'flex',
                                alignItems: 'center',
                                color: isSelected ? '#158901' : '#4b5563',
                            }}
                        >
                            {option.icon}
                        </Box>
                    )}
                    <Box className={styles.textStack}>
                        <Typography className={classNameLabel}>{option.label}</Typography>
                        {option.description && (
                            <Typography className={classNameDescription}>
                                {option.description}
                            </Typography>
                        )}
                    </Box>
                </Box>
                {isSelected && <Check className={styles.checkIcon} />}
            </MenuItem>
        );
    };

    return (
        <FormControl
            fullWidth={fullWidth}
            error={error}
            disabled={disabled}
            className={`${styles.container} ${className || ''}`}
        >
            {label && (
                <Typography component="label" htmlFor={id} className={styles.label}>
                    {label}
                </Typography>
            )}
            <Select<T>
                id={id}
                name={name}
                value={value}
                displayEmpty
                open={isOpen}
                onOpen={() => setIsOpen(true)}
                onClose={() => setIsOpen(false)}
                onChange={handleChange}
                IconComponent={CustomArrowOrLoadingIcon}
                renderValue={renderSelectedValue}
                MenuProps={{
                    PaperProps: { className: styles.menuPaper },
                    anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                    transformOrigin: { vertical: 'top', horizontal: 'left' },
                }}
                sx={selectSx}
            >
                {options.map((option) => renderSelectOptions(option))}
            </Select>
            {helperText && <FormHelperText>{helperText}</FormHelperText>}
        </FormControl>
    );
};

export default CustomSelect;
