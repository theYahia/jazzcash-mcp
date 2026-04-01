import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client = null;
function getClient() { if (!_client)
    _client = new JazzCashClient(); return _client; }
export const createVoucherSchema = z.object({
    amount: z.number().positive().describe("Voucher amount in PKR"),
    mobile_number: z.string().describe("Mobile number for voucher (03XXXXXXXXX)"),
    cnic: z.string().describe("Last 6 digits of CNIC"),
    txn_ref: z.string().describe("Unique transaction reference"),
});
export async function handleCreateVoucher(params) {
    const dateTime = getClient().getFormattedDateTime();
    const expiry = getClient().getExpiryDateTime();
    const fields = {
        pp_Amount: params.amount.toString(),
        pp_CNIC: params.cnic,
        pp_Language: "EN",
        pp_MerchantID: getClient().getMerchantId(),
        pp_MobileNumber: params.mobile_number,
        pp_Password: getClient().getPassword(),
        pp_TxnCurrency: "PKR",
        pp_TxnDateTime: dateTime,
        pp_TxnExpiryDateTime: expiry,
        pp_TxnRefNo: params.txn_ref,
        pp_TxnType: "MWALLET",
    };
    fields.pp_SecureHash = getClient().generateHash(fields);
    const result = await getClient().post("/2.0/Purchase/CreateVoucher", fields);
    return JSON.stringify(result, null, 2);
}
//# sourceMappingURL=create-voucher.js.map