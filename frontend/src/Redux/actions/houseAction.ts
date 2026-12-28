/* eslint-disable indent */
import { Dispatch } from 'react';
import { Method } from 'axios';
import { get } from 'lodash';

import { buildURL } from '../apiServices/buildURL';
import { callAxiosAPI } from '../apiServices/calAPPI';
import { initiateToast } from '../../Components/Custom/CustomToast';
import { prepareHouseDataFromApiResponse } from '../../Utilities/Houses/HouseApi';

import {
    FETCH_HOUSE_LIST,
    FETCH_HOUSE_DETAILS,
    FETCH_HOUSE_DETAILS_ERROR,
    FETCH_CREATED_HOUSE_COUNT,
    CREATE_HOUSE,
    FETCH_HOUSE_EDIT_HISTORY,
    FETCH_HOUSE_ACCESS,
    FETCH_AVAILABLE_USERS_FOR_HOUSE_ACCESS,
} from '../types/houses';

import { HTTP_STATUS_CODE } from '../../Constants/HTTP';
import houseAPIs from '../apiServices/APIs/houseAPIs.json';
import ValidationError from '../../ErrorHandlers/ValidationError';

import { HouseAccessType, HouseEditHistoryType, HouseType } from '../../Types/Houses';
import { HouseReducerStateType } from '../reducers/reducerDataType';
import { CreateHouseFormValueType } from '../../Components/Houses/CreateHouse/constants';
import { GenericUserType, UserAccessItemType } from '../../Types/Users';

type DispatchType = Dispatch<{
    type: string;
    payload: Partial<HouseReducerStateType>;
}>;

export const fetchHouseList = (filters: any) => async (dispatch: DispatchType) => {
    try {
        const { path, method } = houseAPIs.FETCH_HOUSE_LIST;
        const { status, data: houseListResponse } = await callAxiosAPI({
            url: buildURL(path, {}, filters),
            method: method as Method,
        });

        if (status > HTTP_STATUS_CODE.VALID_STATUS_LIMIT) {
            throw new ValidationError('Can not fetch houses list');
        }

        const houseList: HouseType[] =
            get(houseListResponse, 'data.houses', []).map(
                (h: any): HouseType => prepareHouseDataFromApiResponse(h)
            ) ?? [];

        dispatch({
            type: FETCH_HOUSE_LIST,
            payload: { houseList, houseCount: get(houseListResponse, 'data.houseCount', 0) },
        });
    } catch (error) {
        if (error instanceof Error) {
            initiateToast({
                type: 'error',
                message: error.message.toString(),
            });
        }
    }
};

export const fetchHouseDetails = (houseSlug: string) => async (dispatch: DispatchType) => {
    try {
        const { path, method } = houseAPIs.FETCH_HOUSE_DETAILS;
        const { status, data: houseDetailsResponse } = await callAxiosAPI({
            url: buildURL(path, { houseSlug }),
            method: method as Method,
        });

        const houseDetailsResponseData = get(houseDetailsResponse, 'data.house', undefined);

        if (status > HTTP_STATUS_CODE.VALID_STATUS_LIMIT || !houseDetailsResponseData) {
            throw new ValidationError('Can not fetch house details');
        }

        const houseDetails: HouseType = prepareHouseDataFromApiResponse(
            houseDetailsResponse.data.house
        );

        dispatch({
            type: FETCH_HOUSE_DETAILS,
            payload: { house: houseDetails },
        });
    } catch (error) {
        if (error instanceof Error) {
            initiateToast({
                type: 'error',
                message: error.message.toString(),
            });
        }

        dispatch({
            type: FETCH_HOUSE_DETAILS_ERROR,
            payload: {},
        });
    }
};

export const clearHouseDetailsData = () => (dispatch: DispatchType) => {
    dispatch({
        type: FETCH_HOUSE_DETAILS_ERROR,
        payload: {},
    });
};

export const fetchCreatedHouseCount = () => async (dispatch: DispatchType) => {
    try {
        const { path, method } = houseAPIs.FETCH_CREATED_HOUSE_COUNT;
        const { status, data: createdHouseCountResponse } = await callAxiosAPI({
            url: buildURL(path),
            method: method as Method,
        });

        const { success, data, error, message } = createdHouseCountResponse;

        if (status > HTTP_STATUS_CODE.VALID_STATUS_LIMIT) {
            throw new ValidationError('Can not fetch created house count');
        }

        if (!success || error) {
            throw new ValidationError(message || 'Can not fetch created house count');
        }

        const createdHouseCount = get(data, 'totalCreatedHouseCount', 0);

        dispatch({
            type: FETCH_CREATED_HOUSE_COUNT,
            payload: { createdHouseCount },
        });
    } catch (error) {
        if (error instanceof Error) {
            initiateToast({
                type: 'error',
                message: error.message.toString(),
            });
        }
    }
};

export const createHouseAction =
    (houseFormData: CreateHouseFormValueType) => async (dispatch: DispatchType) => {
        try {
            const { UNAUTHENTICATED, UNAUTHORIZED, NOT_FOUND } = HTTP_STATUS_CODE;

            const formData = new FormData();
            formData.append('name', houseFormData.title);
            formData.append('floorCount', String(houseFormData.floors));
            formData.append('description', houseFormData.description || '');

            formData.append('address[address_line]', houseFormData.addressLine);
            formData.append('address[area]', houseFormData.area);
            formData.append('address[upazilla]', houseFormData.upazilla);
            formData.append('address[district]', houseFormData.district);

            if ((houseFormData as any).image) {
                formData.append('image', (houseFormData as any).image);
            }

            const { path, method } = houseAPIs.CREATE_HOUSE;
            const { status, data } = await callAxiosAPI({
                url: buildURL(path),
                method: method as Method,
                data: formData,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not create new houses');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House is not found');
            }

            const { success, message } = data;

            if (!success || status >= 400) {
                throw new ValidationError(message || 'House can not be created');
            }

            dispatch({
                type: CREATE_HOUSE,
                payload: {},
            });

            initiateToast({
                type: 'success',
                message,
            });

            return true;
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }

            return false;
        }
    };

export const updateHouseAction =
    (houseId: number | string, houseFormData: CreateHouseFormValueType) =>
    async (dispatch: DispatchType) => {
        try {
            const { path, method } = houseAPIs.UPDATE_HOUSE;
            const { UNAUTHENTICATED, UNAUTHORIZED, NOT_FOUND } = HTTP_STATUS_CODE;

            const formData = new FormData();
            formData.append('name', houseFormData.title);
            formData.append('floorCount', String(houseFormData.floors));
            formData.append('description', houseFormData.description || '');

            formData.append('address[address_line]', houseFormData.addressLine);
            formData.append('address[area]', houseFormData.area);
            formData.append('address[upazilla]', houseFormData.upazilla);
            formData.append('address[district]', houseFormData.district);

            if ((houseFormData as any).image) {
                formData.append('image', (houseFormData as any).image);
            }

            const { status, data } = await callAxiosAPI({
                url: buildURL(path, { houseId }),
                method: method as Method,
                data: formData,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not update this house');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House is not found');
            }

            const { success, message } = data || {};

            if (!success || status >= 400) {
                throw new ValidationError(message || 'House can not be updated');
            }

            initiateToast({
                type: 'success',
                message,
            });

            return true;
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }

            return false;
        }
    };

export const deleteHouseAction =
    (houseId: number | string) =>
    async (dispatch: DispatchType): Promise<boolean> => {
        try {
            const { UNAUTHENTICATED, UNAUTHORIZED, NOT_FOUND } = HTTP_STATUS_CODE;
            const { path, method } = houseAPIs.DELETE_HOUSE;

            const { status, data } = await callAxiosAPI({
                url: buildURL(path, { houseId }),
                method: method as Method,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not delete this house');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House is not found');
            }

            const { success, message } = data || {};

            if (!success || status >= 400) {
                throw new ValidationError(message || 'House can not be deleted');
            }

            initiateToast({
                type: 'success',
                message,
            });

            return true;
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }

            return false;
        }
    };

export const fetchHouseEditHistoryAction =
    (houseId: string | number, filters = {}) =>
    async (dispatch: DispatchType) => {
        try {
            const { path, method } = houseAPIs.FETCH_EDIT_HISTORY;
            const { NOT_FOUND, UNAUTHENTICATED, UNAUTHORIZED, VALID_STATUS_LIMIT } =
                HTTP_STATUS_CODE;

            const { status, data } = await callAxiosAPI({
                url: buildURL(path, { houseId }, filters),
                method: method as Method,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not access house edit history');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House edit history is not found');
            }

            const { success, message, data: houseEditHistoryResponse } = data || {};

            if (!success || status >= VALID_STATUS_LIMIT) {
                throw new ValidationError(message || 'House edit history can not be fetched');
            }

            const houseEditHistory: HouseEditHistoryType[] = get(
                houseEditHistoryResponse,
                'houseEditHistory',
                []
            ).map((h: any) => ({
                task_type: '',
                task_at: h.createdAt ? new Date(h.createdAt) : new Date(),
                field: String(h.editedColumn ?? ''),
                new_value: get(h, 'value.newValue', '').toString(),
                old_value: get(h, 'value.oldValue', '').toString(),
                editor: {
                    id: h.editor.id,
                    firstName: h.editor.firstName,
                    lastName: h.editor.lastName,
                },
            }));

            dispatch({
                type: FETCH_HOUSE_EDIT_HISTORY,
                payload: {
                    houseEditHistory,
                    houseEditHistoryCount: get(
                        houseEditHistoryResponse,
                        'houseEditHistoryCount',
                        0
                    ),
                },
            });
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }
        }
    };

export const fetchHouseAccessAction =
    (houseId: string | number, filters = {}) =>
    async (dispatch: DispatchType): Promise<boolean> => {
        try {
            const { path, method } = houseAPIs.FETCH_HOUSE_ACCESS;
            const { NOT_FOUND, UNAUTHENTICATED, UNAUTHORIZED, VALID_STATUS_LIMIT } =
                HTTP_STATUS_CODE;

            const { status, data: responseBody } = await callAxiosAPI({
                url: buildURL(path, { houseId }, filters),
                method: method as Method,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not access house user access list');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House access is not found');
            }

            const { success, message, data: responseData, meta } = responseBody || {};

            if (!success || status >= VALID_STATUS_LIMIT) {
                throw new ValidationError(message || 'House access can not be fetched');
            }

            const houseAccess: UserAccessItemType[] = get(responseData, 'houseAccess', []).map(
                (item: any): UserAccessItemType => ({
                    id: item.id,
                    accessFor: {
                        id: Number(item.user.id),
                        email: item.user.email,
                        firstName: item.user.firstName,
                        lastName: item.user.lastName,
                    },
                    accessBy: {
                        id: Number(item.accessProvider.id),
                        email: item.accessProvider.email,
                        firstName: item.accessProvider.firstName,
                        lastName: item.accessProvider.lastName,
                    },
                    role: item.accessType,
                    accessAt: new Date(item.createdAt),
                    accessUpdatedAt: item.updatedAt ? new Date(item.updatedAt) : undefined,
                })
            );
            const houseAccessCount = get(meta, 'pagination.totalItems', houseAccess.length);

            dispatch({
                type: FETCH_HOUSE_ACCESS,
                payload: {
                    houseAccess,
                    houseAccessCount,
                },
            });

            return true;
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }

            return false;
        }
    };

export const fetchAvailableUsersForHouseAccessAction =
    (houseId: string | number, filters = {}) =>
    async (dispatch: DispatchType): Promise<boolean> => {
        try {
            const { path, method } = houseAPIs.FETCH_AVAILABLE_USERS_FOR_HOUSE_ACCESS;
            const { NOT_FOUND, UNAUTHENTICATED, UNAUTHORIZED, VALID_STATUS_LIMIT } =
                HTTP_STATUS_CODE;

            const { status, data: responseBody } = await callAxiosAPI({
                url: buildURL(path, { houseId }, filters),
                method: method as Method,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not access available users for house access');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House is not found');
            }

            const { success, message, data: responseData, meta } = responseBody || {};

            if (!success || status >= VALID_STATUS_LIMIT) {
                throw new ValidationError(
                    message || 'Available users for house access can not be fetched'
                );
            }

            const availableUsers: GenericUserType[] = get(responseData, 'availableUsers', []).map(
                (user: any): GenericUserType => ({
                    id: Number(user.id),
                    firstName: user.firstName,
                    lastName: user.lastName,
                })
            );

            const availableUsersForHouseAccessCount = get(
                meta,
                'pagination.totalItems',
                get(responseData, 'totalAvailableUsersCount', availableUsers.length)
            );

            dispatch({
                type: FETCH_AVAILABLE_USERS_FOR_HOUSE_ACCESS,
                payload: {
                    availableUsers,
                    availableUsersForHouseAccessCount,
                },
            });

            return true;
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }

            return false;
        }
    };

export const addAccessToHouseAction =
    (houseId: string | number, accessData: { userId: number; accessType: HouseAccessType }) =>
    async (dispatch: DispatchType): Promise<boolean> => {
        try {
            const { path, method } = houseAPIs.ADD_HOUSE_ACCESS;
            const { NOT_FOUND, UNAUTHENTICATED, UNAUTHORIZED, VALID_STATUS_LIMIT } =
                HTTP_STATUS_CODE;

            const { status, data } = await callAxiosAPI({
                url: buildURL(path, { houseId }),
                method: method as Method,
                data: accessData,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not add access to this house');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House is not found');
            }

            const { success, message } = data || {};

            if (!success || status >= VALID_STATUS_LIMIT) {
                throw new ValidationError(message || 'Failed to add house access');
            }

            initiateToast({
                type: 'success',
                message,
            });

            return true;
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }

            return false;
        }
    };

export const removeHouseAccess =
    (houseId: string | number, houseAccessId: string | number) =>
    async (dispatch: DispatchType): Promise<boolean> => {
        try {
            const { path, method } = houseAPIs.REMOVE_HOUSE_ACCESS;
            const { NOT_FOUND, UNAUTHENTICATED, UNAUTHORIZED, VALID_STATUS_LIMIT } =
                HTTP_STATUS_CODE;

            const { status, data } = await callAxiosAPI({
                url: buildURL(path, { houseId, houseAccessId }),
                method: method as Method,
            });

            if (status === UNAUTHENTICATED || status === UNAUTHORIZED) {
                throw new ValidationError('You can not remove access for this house');
            }

            if (status === NOT_FOUND) {
                throw new ValidationError('House is not found');
            }

            const { success, message } = data || {};

            if (!success || status >= VALID_STATUS_LIMIT) {
                throw new ValidationError(message || 'Failed to remove house access');
            }

            initiateToast({
                type: 'success',
                message,
            });

            return true;
        } catch (error) {
            if (error instanceof Error) {
                initiateToast({
                    type: 'error',
                    message: error.message.toString(),
                });
            }

            return false;
        }
    };

export const removeHouseAccessAction = removeHouseAccess;
