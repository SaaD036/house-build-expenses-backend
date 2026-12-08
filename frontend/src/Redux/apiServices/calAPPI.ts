import axios, { RawAxiosRequestHeaders } from 'axios';

import { getCookie, cookieName } from '../../Utilities/Cookies';

import { AxiosPayloadType } from './apiServiceTypes';

export const callAxiosAPIWithoutUserCredential = async (payload: AxiosPayloadType) => {
    const response = await axios({
        validateStatus: (status_code) => true,
        ...payload,
    });

    return response;
};

export const callAxiosAPI = async (payload: AxiosPayloadType) => {
    const authToken = getCookie(cookieName.USER_TOKEN);
    const isFormData = payload.data instanceof FormData;

    const headers: RawAxiosRequestHeaders = {
        ...payload.headers,
        Authorization: `Bearer ${authToken}`,
    };

    if (isFormData) {
        delete headers['Content-Type'];
        delete headers['content-type'];
    } else if (!headers['Content-Type'] && !headers['content-type']) {
        headers['Content-Type'] = 'application/json';
    }

    const response = await axios({
        ...payload,
        headers,
        validateStatus: (status_code) => true,
    });

    return response;
};
