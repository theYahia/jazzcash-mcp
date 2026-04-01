import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client: JazzCashClient | null = null;function getClient(): JazzCashClient { if (!_client) _client = new JazzCashClient(); return _client; }
export const refundPaymentSchema = z.object({
  txn_ref: z.string().describe("Original transaction reference to refund"),
  amount: z.number().positive().describe("Refund amount in PKR"),
});

export async function handleRefundPayment(params: z.infer<typeof refundPaymentSchema>): Promise<string> {
  const dateTime = getClient().getFormattedDateTime();
  const fields: Record<string, string> = {
    pp_Amount: params.amount.toString(),
    pp_MerchantID: getClient().getMerchantId(),
    pp_Password: getClient().getPassword(),
    pp_TxnCurrency: "PKR",
    pp_TxnDateTime: dateTime,
    pp_TxnRefNo: params.txn_ref,
  };
  fields.pp_SecureHash = getClient().generateHash(fields);
  const result = await getClient().post("/2.0/Purchase/Refund", fields);
  return JSON.stringify(result, null, 2);
}
