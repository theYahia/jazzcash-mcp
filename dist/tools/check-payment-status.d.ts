import { z } from "zod";
export declare const checkPaymentStatusSchema: z.ZodObject<{
    txn_ref: z.ZodString;
}, "strip", z.ZodTypeAny, {
    txn_ref: string;
}, {
    txn_ref: string;
}>;
export declare function handleCheckPaymentStatus(params: z.infer<typeof checkPaymentStatusSchema>): Promise<string>;
