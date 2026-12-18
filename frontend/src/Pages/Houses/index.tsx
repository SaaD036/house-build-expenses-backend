import React, { useEffect, useMemo, useState } from 'react';

import { useQuery } from '../../Redux/apiServices/buildURL';

import Header from '../../Components/Header';
import CustomNavTabs from '../../Components/Custom/CustomTab';
import CustomErrorBoundary from '../../Components/Custom/CustomErrorBoundary';
import HousePageComponent from '../../Components/Houses/HousePageComponent';

import { HOUSES_PAGE_TABS_VALUES, HOUSE_PAGE_TABS } from './constants';
import { getUserFromToken } from '../../Utilities/Users/UserToken';
import { AdminRoleArray, UserRole } from '../../Constants/Users';

const HOME_PAGE_TITLE = 'HBE';

const HousePage = () => {
    const query = useQuery();
    const user = getUserFromToken();
    const tabName = query.get('tab') || HOUSES_PAGE_TABS_VALUES.YOUR_HOUSES;

    const [activeTab, setActiveTab] = useState(tabName);
    const isAdminOrVisitorAdmin = Boolean(user && AdminRoleArray.includes(user.role));

    const tabItems = useMemo(() => {
        if (isAdminOrVisitorAdmin) {
            return HOUSE_PAGE_TABS.filter(
                (tab) => tab.value !== HOUSES_PAGE_TABS_VALUES.SHARED_HOUSES
            ).map((tab) =>
                tab.value === HOUSES_PAGE_TABS_VALUES.YOUR_HOUSES
                    ? { ...tab, label: 'Houses' }
                    : tab
            );
        }

        return HOUSE_PAGE_TABS;
    }, [isAdminOrVisitorAdmin]);

    useEffect(() => {
        document.title = HOME_PAGE_TITLE;
    }, []);

    useEffect(() => {
        if (isAdminOrVisitorAdmin && activeTab === HOUSES_PAGE_TABS_VALUES.SHARED_HOUSES) {
            setActiveTab(HOUSES_PAGE_TABS_VALUES.YOUR_HOUSES);
        }
    }, [isAdminOrVisitorAdmin, activeTab]);

    return (
        <div className={'pageComponent center'}>
            <Header
                components={
                    <CustomNavTabs
                        tabItems={tabItems}
                        selectedTab={activeTab}
                        onTabSelect={(tab: string) => setActiveTab(tab)}
                    />
                }
            />
            <CustomErrorBoundary key={activeTab}>
                <HousePageComponent tabName={activeTab} />
            </CustomErrorBoundary>
        </div>
    );
};

export default HousePage;
