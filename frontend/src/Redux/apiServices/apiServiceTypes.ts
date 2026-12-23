import { Method, RawAxiosRequestHeaders } from 'axios';

export type ApiResponseDataType = {
    data?: object;
    message: string;
    meta?: object;
    statusCode: number;
    success: boolean;
};

export type AxiosPayloadType = {
    url: string;
    method: Method;
    data?: any;
    headers?: RawAxiosRequestHeaders;
};
