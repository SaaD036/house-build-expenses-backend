import React from 'react';

import MultiTabModal from '../../Custom/CustomModal/MultiTabModal';
import HouseModalDetails from './HouseModalDetails';

import { getMultiTabModalTabItemsForHouseResource } from '../../../Utilities/Houses';

import { HouseModalPropType, HouseModalTabKeyType } from './interfaces';
import { HOUSE_MODAL_TAB } from '../../../Constants/Houses';
import HouseEditHistory from '../HouseEditHistory';
import UserAccessList from '../../Users/UserAccessList';

const HouseModal = ({ house, houseModalTabKey, onCloseModal }: HouseModalPropType) => {
    const getTabContent = (tabKey: HouseModalTabKeyType): React.ReactNode => {
        if (tabKey === HOUSE_MODAL_TAB.DETAILS.key) {
            return <HouseModalDetails house={house} />;
        }

        if (tabKey === HOUSE_MODAL_TAB.EDIT_HISTORY.key) {
            return <HouseEditHistory houseId={house?.id ?? ''} />;
        }

        if (tabKey === HOUSE_MODAL_TAB.ACCESS_LIST.key) {
            return <UserAccessList houseId={house?.id ?? ''} />;
        }

        return <div>Content not found</div>;
    };

    if (!house || !houseModalTabKey) {
        return <></>;
    }

    return (
        <MultiTabModal
            open
            title="House Details"
            onClose={onCloseModal}
            tabs={getMultiTabModalTabItemsForHouseResource(
                house,
                Object.values(HOUSE_MODAL_TAB),
                getTabContent
            )}
            defaultTabId={houseModalTabKey || ''}
        />
    );
};

export default HouseModal;
