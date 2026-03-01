import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  return NextResponse.json({
    ok: true,
    route: "voice-webhook",
    status: "not_implemented",
    message: "Voice webhook verification and persistence are not implemented yet.",
    received: body
  });
}
