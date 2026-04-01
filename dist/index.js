#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createPaymentSchema, handleCreatePayment } from "./tools/create-payment.js";
import { checkPaymentStatusSchema, handleCheckPaymentStatus } from "./tools/check-payment-status.js";
import { createMobileAccountPaymentSchema, handleCreateMobileAccountPayment } from "./tools/create-mobile-account-payment.js";
import { refundPaymentSchema, handleRefundPayment } from "./tools/refund-payment.js";
import { createVoucherSchema, handleCreateVoucher } from "./tools/create-voucher.js";
import { redeemVoucherSchema, handleRedeemVoucher } from "./tools/redeem-voucher.js";
import { getBalanceSchema, handleGetBalance } from "./tools/get-balance.js";
import { inquireTransactionSchema, handleInquireTransaction } from "./tools/inquire-transaction.js";
const server = new McpServer({ name: "jazzcash-mcp", version: "1.0.0" });
server.tool("create_payment", "Create a JazzCash mobile wallet payment.", createPaymentSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleCreatePayment(params) }] }));
server.tool("check_payment_status", "Check JazzCash payment status.", checkPaymentStatusSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleCheckPaymentStatus(params) }] }));
server.tool("create_mobile_account_payment", "Create a mobile account payment.", createMobileAccountPaymentSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleCreateMobileAccountPayment(params) }] }));
server.tool("refund_payment", "Refund a JazzCash payment.", refundPaymentSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleRefundPayment(params) }] }));
server.tool("create_voucher", "Create a JazzCash voucher.", createVoucherSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleCreateVoucher(params) }] }));
server.tool("redeem_voucher", "Redeem a JazzCash voucher.", redeemVoucherSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleRedeemVoucher(params) }] }));
server.tool("get_balance", "Check JazzCash wallet balance.", getBalanceSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleGetBalance(params) }] }));
server.tool("inquire_transaction", "Inquire about a JazzCash transaction.", inquireTransactionSchema.shape, async (params) => ({ content: [{ type: "text", text: await handleInquireTransaction(params) }] }));
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("[jazzcash-mcp] Server started. 8 tools registered.");
}
main().catch((error) => { console.error("[jazzcash-mcp] Error:", error); process.exit(1); });
//# sourceMappingURL=index.js.map