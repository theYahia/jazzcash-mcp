import { z } from "zod";
export declare const createPaymentSchema: z.ZodObject<{
    amount: z.ZodNumber;
    mobile_number: z.ZodString;
    description: z.ZodString;
    txn_ref: z.ZodString;
}, "strip", z.ZodTypeAny, {
    amount: number;
    mobile_number: string;
    description: string;
    txn_ref: string;
}, {
    amount: number;
    mobile_number: string;
    description: string;
    txn_ref: string;
}>;
export declare function handleCreatePayment(params: z.infer<typeof createPaymentSchema>): Promise<string>;
