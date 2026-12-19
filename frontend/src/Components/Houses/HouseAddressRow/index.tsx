import React from 'react';

import CustomKeyValueDisplay from '../../Custom/CustomKeyValueDisplay';

import { prepareKeyValuePairForRow } from '../../Custom/CustomKeyValueDisplay/utilities';
import { HouseAddressType } from '../../../Types/Houses';

const HouseAddressRow = (props: { houseAddress?: HouseAddressType }) => {
    const { houseAddress } = props;

    if (!houseAddress) {
        return <>No address found</>;
    }

    return (
        <CustomKeyValueDisplay
            keyValueData={[
                prepareKeyValuePairForRow('Address Line', houseAddress.addressLine),
                prepareKeyValuePairForRow('Area', houseAddress.area),
                prepareKeyValuePairForRow('Upazilla', houseAddress.upazilla),
                prepareKeyValuePairForRow('District', houseAddress.district),
            ]}
        />
    );
};

export default HouseAddressRow;
