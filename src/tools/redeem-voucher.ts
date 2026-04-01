import { z } from "zod";
import { JazzCashClient } from "../client.js";
let _client: JazzCashClient | null = null;function getClient(): JazzCashClient { if (!_client) _client = new JazzCashClient(); return _client; }
export const redeemVoucherSchema = z.object({
  voucher_number: z.string().describe("Voucher number to redeem"),
  mobile_number: z.string().describe("Mobile number to credit"),
  txn_ref: z.string().describe("Unique transaction reference"),
});

export async function handleRedeemVoucher(params: z.infer<typeof redeemVoucherSchema>): Promise<string> {
  const dateTime = getClient().getFormattedDateTime();
  const fields: Record<string, string> = {
    pp_Language: "EN",
    pp_MerchantID: getClient().getMerchantId(),
    pp_MobileNumber: params.mobile_number,
    pp_Password: getClient().getPassword(),
    pp_TxnCurrency: "PKR",
    pp_TxnDateTime: dateTime,
    pp_TxnRefNo: params.txn_ref,
    pp_VoucherNumber: params.voucher_number,
  };
  fields.pp_SecureHash = getClient().generateHash(fields);
  const result = await getClient().post("/2.0/Purchase/RedeemVoucher", fields);
  return JSON.stringify(result, null, 2);
}
