import { createHmac } from "node:crypto";
const BASE_URL = "https://sandbox.jazzcash.com.pk/ApplicationAPI/API";
const TIMEOUT = 15_000;
export class JazzCashClient {
    merchantId;
    password;
    integritySalt;
    constructor() {
        this.merchantId = process.env.JAZZCASH_MERCHANT_ID ?? "";
        this.password = process.env.JAZZCASH_PASSWORD ?? "";
        this.integritySalt = process.env.JAZZCASH_INTEGRITY_SALT ?? "";
        if (!this.merchantId || !this.password || !this.integritySalt) {
            throw new Error("Environment variables JAZZCASH_MERCHANT_ID, JAZZCASH_PASSWORD, and JAZZCASH_INTEGRITY_SALT are required. " +
                "Get credentials from JazzCash merchant portal.");
        }
    }
    generateHash(fields) {
        const sortedKeys = Object.keys(fields).sort();
        const hashString = this.integritySalt + "&" + sortedKeys.map(k => fields[k]).join("&");
        return createHmac("sha256", this.integritySalt).update(hashString).digest("hex");
    }
    getFormattedDateTime() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const d = String(now.getDate()).padStart(2, "0");
        const h = String(now.getHours()).padStart(2, "0");
        const min = String(now.getMinutes()).padStart(2, "0");
        const s = String(now.getSeconds()).padStart(2, "0");
        return `${y}${m}${d}${h}${min}${s}`;
    }
    getExpiryDateTime() {
        const now = new Date();
        now.setHours(now.getHours() + 1);
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const d = String(now.getDate()).padStart(2, "0");
        const h = String(now.getHours()).padStart(2, "0");
        const min = String(now.getMinutes()).padStart(2, "0");
        const s = String(now.getSeconds()).padStart(2, "0");
        return `${y}${m}${d}${h}${min}${s}`;
    }
    async request(path, body) {
        const url = `${BASE_URL}${path}`;
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), TIMEOUT);
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify(body),
                signal: controller.signal,
            });
            clearTimeout(timer);
            if (!response.ok) {
                const text = await response.text();
                throw new Error(`JazzCash HTTP ${response.status}: ${text}`);
            }
            const contentType = response.headers.get("content-type") ?? "";
            if (contentType.includes("application/json")) {
                return response.json();
            }
            return { status: response.status, message: await response.text() };
        }
        catch (error) {
            clearTimeout(timer);
            if (error instanceof DOMException && error.name === "AbortError") {
                throw new Error("JazzCash: request timeout (15s). Try again later.");
            }
            throw error;
        }
    }
    async post(path, body) {
        return this.request(path, body);
    }
    getMerchantId() {
        return this.merchantId;
    }
    getPassword() {
        return this.password;
    }
}
//# sourceMappingURL=client.js.map