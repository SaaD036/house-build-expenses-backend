import React from 'react';

import MultiTabModal from '../../Custom/CustomModal/MultiTabModal';

import { getTabItems } from './utilities';
import { HouseModalPropType, HouseModalTabKeyType } from './interfaces';
import { HOUSE_MODAL_TAB } from '../../../Constants/Houses';

const HouseModal = ({
    house,
    houseModalTabKey,
    onCloseModal,
}: HouseModalPropType) => {
    const getTabContent = (tabKey: HouseModalTabKeyType): React.ReactNode => {
        if (tabKey === HOUSE_MODAL_TAB.DETAILS.key) {
            return <div>This is house details</div>;
        }

        if (tabKey === HOUSE_MODAL_TAB.EDIT_HISTORY.key) {
            return <div>This is house edit history</div>;
        }

        if (tabKey === HOUSE_MODAL_TAB.ACCESS_LIST.key) {
            return <div>This is house access list</div>;
        }

        return <div>Content not found</div>;
    };

    if (houseModalTabKey === undefined) {
        return <></>;
    }

    return (
        <MultiTabModal
            open
            title="House Details"
            onClose={onCloseModal}
            tabs={getTabItems(house, getTabContent)}
            defaultTabId={houseModalTabKey || ''}
        />
    );
};

export default HouseModal;
