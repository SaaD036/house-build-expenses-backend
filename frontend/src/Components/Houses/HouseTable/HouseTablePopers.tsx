import React from 'react';

import HouseTableActionColumn from './HouseTableActionColumn';

import { HouseTablePopersPropsType } from './interfaces';

const HouseTablePopers = (props: HouseTablePopersPropsType) => {
    const { selectedHouse, actionColumMenuAnchorEl, setActionColumMenuAnchorEl } = props;

    return (
        <HouseTableActionColumn
            selectedHouse={selectedHouse}
            actionColumMenuAnchorEl={actionColumMenuAnchorEl}
            setActionColumMenuAnchorEl={setActionColumMenuAnchorEl}
        />
    );
};

export default HouseTablePopers;
