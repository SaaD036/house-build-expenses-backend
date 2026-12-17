import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import OpenLinkInNewTabIcon from '@mui/icons-material/OpenInNew';
import { MoreVert as ActionColumnIcon } from '@mui/icons-material';

import CustomTable from '../../Custom/CustomTable';
import HouseTablePopers from './HouseTablePopers';

import { getHouseTableRowData } from './utilities';

import { HouseTablePropsType } from '../interfaces';
import { CustomTableColumnSortDataType } from '../../Custom/CustomTable/interfaces';
import { HouseType } from '../../../Types/Houses';

import { HOUSE_TABLE_COLUMNS } from './constants';
import styles from './styles.module.css';

const HouseTable = (props: HouseTablePropsType) => {
    const { houses, loadHouseData } = props;

    const [selectedHouse, setSelectedHouse] = useState<HouseType | null>(null);
    const [actionColumMenuAnchorEl, setActionColumMenuAnchorEl] = useState<null | HTMLElement>(
        null
    );
    const [houseSortData, setHouseSortData] = useState<CustomTableColumnSortDataType>();

    const getActionColumnItem = (house: HouseType) => {
        return (
            <span
                onClick={(e) => {
                    setActionColumMenuAnchorEl(e.currentTarget);
                    setSelectedHouse(house);
                }}
            >
                <ActionColumnIcon sx={{ color: '#158901' }} className={styles.actionColumnIcon} />
            </span>
        );
    };

    const renderOpenColumnItems = (slug: string) => {
        return (
            <Link to={`/house/${slug}`} target="_blank" rel="noopener noreferrer">
                <OpenLinkInNewTabIcon className="icon" fontSize="small" />
            </Link>
        );
    };

    return (
        <div>
            {selectedHouse && (
                <HouseTablePopers
                    selectedHouse={selectedHouse}
                    loadHouseData={loadHouseData}
                    setSelectedHouse={setSelectedHouse}
                    actionColumMenuAnchorEl={actionColumMenuAnchorEl}
                    setActionColumMenuAnchorEl={setActionColumMenuAnchorEl}
                />
            )}
            <CustomTable
                columns={HOUSE_TABLE_COLUMNS}
                rowData={getHouseTableRowData(houses, renderOpenColumnItems, getActionColumnItem)}
                loadTableData={loadHouseData}
                showRefreshButton
                sort={{
                    sortData: houseSortData,
                    setSortData: (sortData?: CustomTableColumnSortDataType) =>
                        setHouseSortData(sortData),
                }}
            />
        </div>
    );
};

export default HouseTable;
