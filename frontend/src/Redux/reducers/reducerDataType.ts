import {
    ExpendeCreatorUpdaterType,
    ExpenseEditHistoryType,
    ExpenseType,
} from '../../Types/expenses';
import { CurrentViewType } from '../../Types';
import { AccountUserType, UserType, UserAccessItemType, GenericUserType } from '../../Types/Users';
import { DO, DoDetailsType } from '../../Types/DOs';
import { HouseEditHistoryType, HouseType } from '../../Types/Houses';

export type GeneralReducerStateType = {
    currentView: CurrentViewType | null;
};

export type HouseReducerStateType = {
    houseList: HouseType[] | null;
    houseCount: number | null;
    house: HouseType | null;
    houseLastFetchTime: Date | null;
    createdHouseCount: number;
    houseEditHistory: HouseEditHistoryType[];
    houseEditHistoryCount?: number;
    houseAccess: UserAccessItemType[];
    houseAccessCount: number;
    availableUsersForAccess: GenericUserType[];
    availableUsersForHouseAccessCount: number;
};

export type ExpenseReducerStateType = {
    expenses: ExpenseType[] | null;
    expenseDetails: ExpenseType | null;
    expenseEditHistory: {
        history: ExpenseEditHistoryType[];
        lastUpdater: ExpendeCreatorUpdaterType | null;
    } | null;
    expenseDoDetails: DoDetailsType | null;
    expensesCount: number | null;
    totalExpenses: number | null;
    totalExpensesForThisYear: number | null;
};

export type AuthReducerStateType = {
    loggedInUser: string | null;
};

export type UserReducerStateType = {
    users: UserType[] | null;
    totalUsers: number | null;
    accountUser: AccountUserType | null;
};

export type DOreducerType = {
    dos: DO[] | null;
    doCount: number | null;
};
