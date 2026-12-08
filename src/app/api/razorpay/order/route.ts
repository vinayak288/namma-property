import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { amount, planId, planName, userId } = await request.json();

    if (!amount || !planId) {
      return NextResponse.json({ success: false, error: "Invalid payment parameters" }, { status: 400 });
    }

    // In production with live Razorpay instance:
    // const instance = new Razorpay({ key_id: ..., key_secret: ... });
    // const order = await instance.orders.create({ amount: amount * 100, currency: "INR", receipt: `rcpt_${Date.now()}` });

    const orderId = `order_namma_${Date.now()}`;

    return NextResponse.json({
      success: true,
      orderId,
      amount: amount * 100, // in paise
      currency: "INR",
      planName,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
