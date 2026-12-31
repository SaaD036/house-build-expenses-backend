import React, { useMemo } from 'react';

import { Overlay, Popover } from 'react-bootstrap';

import { getDynamicZIndex } from './utilities';

import { CustomPopoverProps } from './interfaces';
import styles from './styles.module.css';

const CustomPopover = (props: CustomPopoverProps) => {
    const {
        id,
        children,
        title,
        placement,
        anchorEl,
        className,
        headerClassName,
        bodyClassname,
        onClose,
    } = props;

    const dynamicZIndex = useMemo(() => getDynamicZIndex(anchorEl), [anchorEl]);

    const renderPopoverHeader = () => {
        if (typeof title !== 'string') {
            return title;
        }

        return <b>{title}</b>;
    };

    return (
        <div>
            <Overlay
                show={Boolean(anchorEl)}
                target={anchorEl}
                rootClose
                onHide={onClose}
                placement={placement}
            >
                <Popover
                    id={id}
                    className={`${styles.popover}  ${className || ''}`}
                    style={{ zIndex: dynamicZIndex }}
                >
                    {title && (
                        <Popover.Header
                            className={`${styles.popoverHeader} ${headerClassName || ''}`}
                        >
                            {renderPopoverHeader()}
                        </Popover.Header>
                    )}
                    <Popover.Body className={bodyClassname}>{children}</Popover.Body>
                </Popover>
            </Overlay>
        </div>
    );
};

export default CustomPopover;
