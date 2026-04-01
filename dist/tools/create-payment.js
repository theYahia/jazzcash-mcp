import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client = null;
function getClient() { if (!_client)
    _client = new JazzCashClient(); return _client; }
export const createPaymentSchema = z.object({
    amount: z.number().positive().describe("Payment amount in PKR (paisa)"),
    mobile_number: z.string().describe("Customer mobile number (03XXXXXXXXX)"),
    description: z.string().describe("Payment description"),
    txn_ref: z.string().describe("Unique transaction reference"),
});
export async function handleCreatePayment(params) {
    const dateTime = getClient().getFormattedDateTime();
    const expiry = getClient().getExpiryDateTime();
    const fields = {
        pp_Amount: params.amount.toString(),
        pp_BillReference: "billRef",
        pp_Description: params.description,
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
    const result = await getClient().post("/2.0/Purchase/DoMWalletTransaction", fields);
    return JSON.stringify(result, null, 2);
}
//# sourceMappingURL=create-payment.js.map