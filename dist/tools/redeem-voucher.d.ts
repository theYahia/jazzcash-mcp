import { z } from "zod";
export declare const redeemVoucherSchema: z.ZodObject<{
    voucher_number: z.ZodString;
    mobile_number: z.ZodString;
    txn_ref: z.ZodString;
}, "strip", z.ZodTypeAny, {
    mobile_number: string;
    txn_ref: string;
    voucher_number: string;
}, {
    mobile_number: string;
    txn_ref: string;
    voucher_number: string;
}>;
export declare function handleRedeemVoucher(params: z.infer<typeof redeemVoucherSchema>): Promise<string>;
