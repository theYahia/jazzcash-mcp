import { z } from "zod";
export declare const getBalanceSchema: z.ZodObject<{
    mobile_number: z.ZodString;
    cnic: z.ZodString;
}, "strip", z.ZodTypeAny, {
    mobile_number: string;
    cnic: string;
}, {
    mobile_number: string;
    cnic: string;
}>;
export declare function handleGetBalance(params: z.infer<typeof getBalanceSchema>): Promise<string>;
