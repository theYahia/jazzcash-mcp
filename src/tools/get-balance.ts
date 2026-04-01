import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client: JazzCashClient | null = null;function getClient(): JazzCashClient { if (!_client) _client = new JazzCashClient(); return _client; }
export const getBalanceSchema = z.object({
  mobile_number: z.string().describe("Mobile number to check balance (03XXXXXXXXX)"),
  cnic: z.string().describe("Last 6 digits of CNIC"),
});

export async function handleGetBalance(params: z.infer<typeof getBalanceSchema>): Promise<string> {
  const dateTime = getClient().getFormattedDateTime();
  const fields: Record<string, string> = {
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
