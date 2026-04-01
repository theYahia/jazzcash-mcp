import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client = null;
function getClient() { if (!_client)
    _client = new JazzCashClient(); return _client; }
export const getBalanceSchema = z.object({
    mobile_number: z.string().describe("Mobile number to check balance (03XXXXXXXXX)"),
    cnic: z.string().describe("Last 6 digits of CNIC"),
});
export async function handleGetBalance(params) {
    const dateTime = getClient().getFormattedDateTime();
    const fields = {
        pp_CNIC: params.cnic,
        pp_Language: "EN",
        pp_MerchantID: getClient().getMerchantId(),
        pp_MobileNumber: params.mobile_number,
        pp_Password: getClient().getPassword(),
        pp_TxnDateTime: dateTime,
    };
    fields.pp_SecureHash = getClient().generateHash(fields);
    const result = await getClient().post("/2.0/Purchase/BalanceInquiry", fields);
    return JSON.stringify(result, null, 2);
}
//# sourceMappingURL=get-balance.js.map