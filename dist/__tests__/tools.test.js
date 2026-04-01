import { describe, it, expect, vi, beforeEach } from "vitest";
import { createPaymentSchema } from "../tools/create-payment.js";
import { checkPaymentStatusSchema } from "../tools/check-payment-status.js";
import { createMobileAccountPaymentSchema } from "../tools/create-mobile-account-payment.js";
import { refundPaymentSchema } from "../tools/refund-payment.js";
import { createVoucherSchema } from "../tools/create-voucher.js";
import { redeemVoucherSchema } from "../tools/redeem-voucher.js";
import { getBalanceSchema } from "../tools/get-balance.js";
import { inquireTransactionSchema } from "../tools/inquire-transaction.js";
describe("jazzcash-mcp schemas", () => {
    it("validates create_payment params", () => {
        const valid = createPaymentSchema.safeParse({
            amount: 5000,
            mobile_number: "03001234567",
            description: "Test payment",
            txn_ref: "TXN-001",
        });
        expect(valid.success).toBe(true);
    });
    it("rejects create_payment with negative amount", () => {
        const invalid = createPaymentSchema.safeParse({
            amount: -100,
            mobile_number: "03001234567",
            description: "Test",
            txn_ref: "TXN-001",
        });
        expect(invalid.success).toBe(false);
    });
    it("validates check_payment_status params", () => {
        const valid = checkPaymentStatusSchema.safeParse({ txn_ref: "TXN-001" });
        expect(valid.success).toBe(true);
    });
    it("validates create_mobile_account_payment params", () => {
        const valid = createMobileAccountPaymentSchema.safeParse({
            amount: 10000,
            mobile_number: "03001234567",
            cnic: "123456",
            txn_ref: "TXN-002",
        });
        expect(valid.success).toBe(true);
    });
    it("validates refund_payment params", () => {
        const valid = refundPaymentSchema.safeParse({
            txn_ref: "TXN-001",
            amount: 5000,
        });
        expect(valid.success).toBe(true);
    });
    it("validates create_voucher params", () => {
        const valid = createVoucherSchema.safeParse({
            amount: 2000,
            mobile_number: "03001234567",
            cnic: "123456",
            txn_ref: "TXN-003",
        });
        expect(valid.success).toBe(true);
    });
    it("validates redeem_voucher params", () => {
        const valid = redeemVoucherSchema.safeParse({
            voucher_number: "VCHR-12345",
            mobile_number: "03001234567",
            txn_ref: "TXN-004",
        });
        expect(valid.success).toBe(true);
    });
    it("validates get_balance params", () => {
        const valid = getBalanceSchema.safeParse({
            mobile_number: "03001234567",
            cnic: "123456",
        });
        expect(valid.success).toBe(true);
    });
    it("validates inquire_transaction params", () => {
        const valid = inquireTransactionSchema.safeParse({ txn_ref: "TXN-001" });
        expect(valid.success).toBe(true);
    });
    it("accepts optional description in mobile account payment", () => {
        const valid = createMobileAccountPaymentSchema.safeParse({
            amount: 10000,
            mobile_number: "03001234567",
            cnic: "123456",
            txn_ref: "TXN-005",
            description: "Mobile top-up",
        });
        expect(valid.success).toBe(true);
    });
});
describe("JazzCashClient", () => {
    beforeEach(() => {
        vi.stubEnv("JAZZCASH_MERCHANT_ID", "");
        vi.stubEnv("JAZZCASH_PASSWORD", "");
        vi.stubEnv("JAZZCASH_INTEGRITY_SALT", "");
    });
    it("throws when credentials are missing", async () => {
        const { JazzCashClient } = await import("../client.js");
        expect(() => new JazzCashClient()).toThrow("JAZZCASH_MERCHANT_ID");
    });
    it("generates HMAC hash correctly", async () => {
        vi.stubEnv("JAZZCASH_MERCHANT_ID", "test_merchant");
        vi.stubEnv("JAZZCASH_PASSWORD", "test_pass");
        vi.stubEnv("JAZZCASH_INTEGRITY_SALT", "test_salt");
        const { JazzCashClient } = await import("../client.js");
        const client = new JazzCashClient();
        const hash = client.generateHash({ a: "1", b: "2" });
        expect(hash).toBeTruthy();
        expect(typeof hash).toBe("string");
        expect(hash.length).toBe(64);
    });
});
//# sourceMappingURL=tools.test.js.map