export interface JazzCashPaymentResponse {
    pp_ResponseCode: string;
    pp_ResponseMessage: string;
    pp_TxnRefNo: string;
    pp_Amount: string;
    pp_MobileNumber: string;
    pp_CNIC: string;
    pp_BillReference: string;
    pp_SecureHash: string;
}
export interface JazzCashStatusResponse {
    pp_ResponseCode: string;
    pp_ResponseMessage: string;
    pp_TxnRefNo: string;
    pp_Amount: string;
    pp_TxnDateTime: string;
    pp_SecureHash: string;
}
export interface JazzCashVoucherResponse {
    pp_ResponseCode: string;
    pp_ResponseMessage: string;
    pp_VoucherNumber: string;
    pp_Amount: string;
    pp_SecureHash: string;
}
export interface JazzCashError {
    pp_ResponseCode: string;
    pp_ResponseMessage: string;
}
