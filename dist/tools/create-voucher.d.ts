import { z } from "zod";
export declare const createVoucherSchema: z.ZodObject<{
    amount: z.ZodNumber;
    mobile_number: z.ZodString;
    cnic: z.ZodString;
    txn_ref: z.ZodString;
}, "strip", z.ZodTypeAny, {
    amount: number;
    mobile_number: string;
    txn_ref: string;
    cnic: string;
}, {
    amount: number;
    mobile_number: string;
    txn_ref: string;
    cnic: string;
}>;
export declare function handleCreateVoucher(params: z.infer<typeof createVoucherSchema>): Promise<string>;
