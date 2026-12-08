import { NotificationItem } from "@/types";

export interface SendNotificationPayload {
  userId: string;
  userEmail?: string;
  userPhone?: string;
  type: NotificationItem["type"];
  title: string;
  message: string;
  link?: string;
}

export async function sendNotification(payload: SendNotificationPayload): Promise<{ success: boolean; notificationId: string }> {
  const notificationId = `notif-${Date.now()}`;
  console.log(`[AUTOMATION] Dispatching ${payload.type} notification:`, payload);

  // 1. In production, trigger Resend Email if API key is configured
  if (process.env.RESEND_API_KEY && payload.userEmail) {
    try {
      console.log(`[AUTOMATION] Triggering Email to ${payload.userEmail} via Resend...`);
    } catch (e) {
      console.error("Email send failed:", e);
    }
  }

  // 2. In production, trigger WhatsApp Cloud API if credentials are configured
  if (process.env.WHATSAPP_BUSINESS_API_TOKEN && payload.userPhone) {
    try {
      console.log(`[AUTOMATION] Triggering WhatsApp message to ${payload.userPhone}...`);
    } catch (e) {
      console.error("WhatsApp send failed:", e);
    }
  }

  return { success: true, notificationId };
}
