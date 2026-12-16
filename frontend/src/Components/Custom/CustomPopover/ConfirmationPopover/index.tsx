import React from 'react';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

import CustomPopover from '..';

import { ConfirmationPopoverProps } from '../interfaces';
import styles from './styles.module.css';

const ConfirmationPopover = (props: ConfirmationPopoverProps) => {
    const {
        id,
        title,
        placement,
        confirmationMessage,
        isDeletion,
        anchorEl,
        onClose,
        onCancel,
        onYes,
    } = props;

    const getConfirmButtonStyles = () => {
        return isDeletion ? styles.confirmPopoverDeleteButton : styles.confirmPopoverConfirmButton;
    };

    const renderPopoverHeader = () => {
        const titleContent =
            typeof title === 'string' || !title ? <b>{title || 'Confirmation'}</b> : title;

        return (
            <div className={styles.headerTitleWrapper}>
                <WarningAmberIcon className={styles.warningIcon} />
                {titleContent}
            </div>
        );
    };

    const renderConfirmationText = () => {
        if (!confirmationMessage) {
            const confirmationMessageText = isDeletion
                ? 'Are you sure to delete this item?'
                : 'Are you sure to continue?';

            return <div className={styles.confirmPopoverBodyText}>{confirmationMessageText}</div>;
        }

        if (typeof confirmationMessage === 'string') {
            return <div className={styles.confirmPopoverBodyText}>{confirmationMessage}</div>;
        }

        return <div className={styles.confirmPopoverBodyText}>{confirmationMessage}</div>;
    };

    return (
        <CustomPopover
            id={id}
            anchorEl={anchorEl}
            onClose={onClose}
            placement={placement}
            title={renderPopoverHeader()}
            className={styles.confirmPopoverCard}
            headerClassName={styles.confirmPopoverHeader}
            bodyClassname={styles.confirmPopoverBody}
        >
            <div className={styles.confirmPopoverContent}>
                {renderConfirmationText()}
                <div className={styles.confirmPopoverButtonSection}>
                    <button
                        type="button"
                        className={`
                            ${styles.confirmPopoverButton}
                            ${styles.confirmPopoverCancelButton}
                        `}
                        onClick={onCancel ?? onClose}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className={`
                            ${styles.confirmPopoverButton}
                            ${getConfirmButtonStyles()}
                        `}
                        onClick={onYes}
                    >
                        {isDeletion ? 'Delete' : 'Confirm'}
                    </button>
                </div>
            </div>
        </CustomPopover>
    );
};

export default ConfirmationPopover;
