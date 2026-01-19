export interface ResponseMsgDTO<T>{
    data: T;
    error: any;
    logId: string;
    resultCode: string;
    resultMsg: string;
}