import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client = null;
function getClient() { if (!_client)
    _client = new JazzCashClient(); return _client; }
export const createMobileAccountPaymentSchema = z.object({
    amount: z.number().positive().describe("Amount in PKR"),
    mobile_number: z.string().describe("Mobile account number (03XXXXXXXXX)"),
    cnic: z.string().describe("Last 6 digits of CNIC"),
    description: z.string().optional().describe("Payment description"),
    txn_ref: z.string().describe("Unique transaction reference"),
});
export async function handleCreateMobileAccountPayment(params) {
    const dateTime = getClient().getFormattedDateTime();
    const expiry = getClient().getExpiryDateTime();
    const fields = {
        pp_Amount: params.amount.toString(),
        pp_BillReference: "billRef",
        pp_CNIC: params.cnic,
        pp_Description: params.description ?? "",
        pp_Language: "EN",
        pp_MerchantID: getClient().getMerchantId(),
        pp_MobileNumber: params.mobile_number,
        pp_Password: getClient().getPassword(),
        pp_TxnCurrency: "PKR",
        pp_TxnDateTime: dateTime,
        pp_TxnExpiryDateTime: expiry,
        pp_TxnRefNo: params.txn_ref,
        pp_TxnType: "MA",
    };
    fields.pp_SecureHash = getClient().generateHash(fields);
    const result = await getClient().post("/2.0/Purchase/DoMWalletTransaction", fields);
    return JSON.stringify(result, null, 2);
}
//# sourceMappingURL=create-mobile-account-payment.js.map