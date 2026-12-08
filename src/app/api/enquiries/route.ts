import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";
import { sendNotification } from "@/lib/notifications";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.property_id || !body.sender_name || !body.sender_phone) {
      return NextResponse.json(
        { success: false, error: "Missing required enquiry details." },
        { status: 400 }
      );
    }

    const enquiry = await createEnquiry(body);

    // Automation: Dispatch notification
    await sendNotification({
      userId: body.user_id || "owner-1",
      userPhone: body.sender_phone,
      userEmail: body.sender_email,
      type: "new_enquiry",
      title: `New Property Inquiry from ${body.sender_name}`,
      message: body.message,
    });

    return NextResponse.json({ success: true, enquiry }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
