import crypto from "crypto";

export interface CreateOrderParams {
  amount: number; // in INR
  currency?: string;
  receipt: string;
  notes?: Record<string, string>;
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secretKey: string = process.env.RAZORPAY_KEY_SECRET || "default_test_secret"
): boolean {
  if (!orderId || !paymentId || !signature) return false;

  const body = `${orderId}|${paymentId}`;
  const expectedSignature = crypto
    .createHmac("sha256", secretKey)
    .update(body)
    .digest("hex");

  return expectedSignature === signature;
}
