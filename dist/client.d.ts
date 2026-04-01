export declare class JazzCashClient {
    private merchantId;
    private password;
    private integritySalt;
    constructor();
    generateHash(fields: Record<string, string>): string;
    getFormattedDateTime(): string;
    getExpiryDateTime(): string;
    request(path: string, body: Record<string, string>): Promise<unknown>;
    post(path: string, body: Record<string, string>): Promise<unknown>;
    getMerchantId(): string;
    getPassword(): string;
}
