import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  return NextResponse.json({
    ok: true,
    route: "calendar-book",
    status: "not_implemented",
    message: "Cal.com booking creation is not implemented yet.",
    received: body
  });
}
