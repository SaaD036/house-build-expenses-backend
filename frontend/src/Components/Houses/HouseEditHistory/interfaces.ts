import { HouseEditHistoryType } from '../../../Types/Houses';

export type HouseEditHistoryPropsType = {
    houseId: number | string;
    houseEditHistoryCount: number;
    houseEditHistory: HouseEditHistoryType[];
    fetchHouseEditHistoryAction: (houseId: string | number, filters: any) => Promise<void>;
};
