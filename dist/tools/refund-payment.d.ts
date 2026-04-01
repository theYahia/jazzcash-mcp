import { z } from "zod";
export declare const refundPaymentSchema: z.ZodObject<{
    txn_ref: z.ZodString;
    amount: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    amount: number;
    txn_ref: string;
}, {
    amount: number;
    txn_ref: string;
}>;
export declare function handleRefundPayment(params: z.infer<typeof refundPaymentSchema>): Promise<string>;
