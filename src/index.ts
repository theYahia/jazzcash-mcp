#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { getClient } from "./client.js";
import { getPackageVersion, SUCCESS_CODE } from "./config.js";
import type { JazzCashResponse } from "./types.js";

import { createPaymentSchema, handleCreatePayment } from "./tools/create-payment.js";
import { createMobileAccountPaymentSchema, handleCreateMobileAccountPayment } from "./tools/create-mobile-account-payment.js";
import { createVoucherSchema, handleCreateVoucher } from "./tools/create-voucher.js";
import { checkPaymentStatusSchema, handleCheckPaymentStatus } from "./tools/check-payment-status.js";
import { refundPaymentSchema, handleRefundPayment } from "./tools/refund-payment.js";

const server = new McpServer({ name: "jazzcash-mcp", version: getPackageVersion() });

/**
 * Single safe execution wrapper for every tool handler:
 *  - catches throws (missing creds, HTTP/timeout, response-hash mismatch) → isError result;
 *  - for write operations, flags a non-success JazzCash pp_ResponseCode as an error so the
 *    model never reports a declined/failed payment as a success.
 */
async function runTool(handler: () => Promise<JazzCashResponse>, readOnly: boolean) {
  try {
    const result = await handler();
    const code = result.pp_ResponseCode;
    const isError = !readOnly && code !== undefined && code !== SUCCESS_CODE;
    const body = JSON.stringify(result, null, 2);
    const text = isError
      ? `JazzCash returned ${code}: ${result.pp_ResponseMessage ?? "operation failed"}\n${body}`
      : body;
    return { content: [{ type: "text" as const, text }], isError };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { content: [{ type: "text" as const, text: `JazzCash error: ${msg}` }], isError: true };
  }
}

const registered = [
  server.registerTool(
    "create_payment",
    {
      description:
        "Create a JazzCash Mobile Wallet (MWALLET) payment. amount is in PKR rupees (converted to paisa). txn_ref is auto-generated when omitted. Returns the JazzCash pp_ResponseCode/pp_ResponseMessage. Money-moving and non-idempotent — do not retry blindly.",
      inputSchema: createPaymentSchema.shape,
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    },
    (params) => runTool(() => handleCreatePayment(params), false)
  ),

  server.registerTool(
    "create_mobile_account_payment",
    {
      description:
        "Create a CNIC-enabled JazzCash Mobile Account payment (MWALLET with the last 6 CNIC digits). amount is in PKR rupees. Returns pp_ResponseCode/pp_ResponseMessage. Money-moving and non-idempotent.",
      inputSchema: createMobileAccountPaymentSchema.shape,
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    },
    (params) => runTool(() => handleCreateMobileAccountPayment(params), false)
  ),

  server.registerTool(
    "create_voucher",
    {
      description:
        "Create a JazzCash Over-The-Counter (OTC) voucher payment. amount is in PKR rupees. The response carries a voucher number the customer redeems offline at a JazzCash outlet (there is no redeem API). Money-moving and non-idempotent.",
      inputSchema: createVoucherSchema.shape,
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
    },
    (params) => runTool(() => handleCreateVoucher(params), false)
  ),

  server.registerTool(
    "check_payment_status",
    {
      description:
        "Look up the status of a JazzCash transaction by its reference (PaymentInquiry/Inquire). Read-only; returns the current pp_ResponseCode/pp_ResponseMessage for the queried transaction.",
      inputSchema: checkPaymentStatusSchema.shape,
      annotations: { readOnlyHint: true, openWorldHint: true },
    },
    (params) => runTool(() => handleCheckPaymentStatus(params), true)
  ),

  server.registerTool(
    "refund_payment",
    {
      description:
        "Refund a JazzCash transaction (authorize/Refund). amount is in PKR rupees. IRREVERSIBLE — moves money back to the customer. Per JazzCash, refunds apply to card transactions; verify applicability for wallet/OTC.",
      inputSchema: refundPaymentSchema.shape,
      annotations: { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: true },
    },
    (params) => runTool(() => handleRefundPayment(params), false)
  ),
];

async function main() {
  // Fail fast on misconfiguration: instantiate the client (validates env credentials) before connecting,
  // so a misconfigured server errors out clearly instead of advertising tools that fail on first use.
  getClient();
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`[jazzcash-mcp] Server started (v${getPackageVersion()}). ${registered.length} tools registered.`);
}

main().catch((error) => {
  console.error("[jazzcash-mcp] Fatal:", error instanceof Error ? error.message : error);
  process.exit(1);
});
