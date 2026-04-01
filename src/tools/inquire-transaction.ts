import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client: JazzCashClient | null = null;function getClient(): JazzCashClient { if (!_client) _client = new JazzCashClient(); return _client; }
export const inquireTransactionSchema = z.object({
  txn_ref: z.string().describe("Transaction reference to inquire"),
});

export async function handleInquireTransaction(params: z.infer<typeof inquireTransactionSchema>): Promise<string> {
  const dateTime = getClient().getFormattedDateTime();
  const fields: Record<string, string> = {
    pp_MerchantID: getClient().getMerchantId(),
    pp_Password: getClient().getPassword(),
    pp_TxnDateTime: dateTime,
    pp_TxnRefNo: params.txn_ref,
  };
  fields.pp_SecureHash = getClient().generateHash(fields);
  const result = await getClient().post("/2.0/Purchase/TransactionInquiry", fields);
  return JSON.stringify(result, null, 2);
}
