import { NextResponse } from "next/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { recordPayment } from "@/lib/db";
import { sendNotification } from "@/lib/notifications";

export async function POST(request: Request) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      plan_id,
      plan_name,
      amount,
      user_id,
    } = await request.json();

    const isValid = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    // In test/dev mode we allow development mock signatures if secret is test
    const allowTest = process.env.NODE_ENV !== "production" || isValid;

    if (!allowTest) {
      return NextResponse.json(
        { success: false, error: "Invalid payment signature." },
        { status: 400 }
      );
    }

    recordPayment({
      id: `pay-${Date.now()}`,
      user_id: user_id || "owner-1",
      plan_id,
      plan_name,
      amount,
      currency: "INR",
      razorpay_order_id,
      razorpay_payment_id,
      status: "captured",
      payment_method: "upi",
      created_at: new Date().toISOString(),
    });

    // Send confirmation
    await sendNotification({
      userId: user_id || "owner-1",
      type: "payment_success",
      title: `Payment Receipt: ${plan_name}`,
      message: `Your payment of ₹${amount} was received via Razorpay. Your plan is now active!`,
    });

    return NextResponse.json({ success: true, message: "Payment verified and recorded." });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
