import { z } from "zod";
export declare const createMobileAccountPaymentSchema: z.ZodObject<{
    amount: z.ZodNumber;
    mobile_number: z.ZodString;
    cnic: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    txn_ref: z.ZodString;
}, "strip", z.ZodTypeAny, {
    amount: number;
    mobile_number: string;
    txn_ref: string;
    cnic: string;
    description?: string | undefined;
}, {
    amount: number;
    mobile_number: string;
    txn_ref: string;
    cnic: string;
    description?: string | undefined;
}>;
export declare function handleCreateMobileAccountPayment(params: z.infer<typeof createMobileAccountPaymentSchema>): Promise<string>;
