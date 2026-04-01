import { z } from "zod";
export declare const inquireTransactionSchema: z.ZodObject<{
    txn_ref: z.ZodString;
}, "strip", z.ZodTypeAny, {
    txn_ref: string;
}, {
    txn_ref: string;
}>;
export declare function handleInquireTransaction(params: z.infer<typeof inquireTransactionSchema>): Promise<string>;
