import { NextResponse } from "next/server";
import { getProperties, createProperty } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = searchParams.get("city") || undefined;
  const locality = searchParams.get("locality") || undefined;
  const category = searchParams.get("category") || undefined;

  const properties = await getProperties({ city, locality, category, status: "approved" });
  return NextResponse.json({ success: true, properties });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Server-side validation
    if (
      typeof body.title !== "string" ||
      body.title.trim().length < 5 ||
      typeof body.city !== "string" ||
      typeof body.locality !== "string" ||
      !body.price ||
      Number(body.price) <= 0
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid or missing required fields: title (min 5 chars), price (>0), city, locality" },
        { status: 400 }
      );
    }

    // Enforce safe server-controlled defaults so callers cannot self-approve or self-verify
    const sanitizedPayload = {
      ...body,
      title: body.title.trim().slice(0, 160),
      description: typeof body.description === "string" ? body.description.trim().slice(0, 4000) : "",
      price: Number(body.price),
      status: "pending_approval" as const,
      is_featured: false,
      is_verified: false,
    };

    const created = await createProperty(sanitizedPayload);
    return NextResponse.json({ success: true, property: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || "Internal server error" }, { status: 500 });
  }
}