import { NextRequest, NextResponse } from "next/server";
import { getSessionCookieOptions, isSecureRequest } from "@/auth";

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true }, { status: 200 });
  response.cookies.set({
    ...getSessionCookieOptions(0, isSecureRequest(request)),
    value: "",
    expires: new Date(0),
  });
  return response;
}
