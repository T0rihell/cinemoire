
import { NextResponse } from "next/server";

import {
  clearSessionCookie,
  deleteCurrentSession,
} from "@/lib/auth/session";

import { checkOrigin } from "@/lib/auth/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const originError = checkOrigin(request);
  if (originError) return originError;

  await deleteCurrentSession();

  const response = NextResponse.json({
    success: true,
  });

  clearSessionCookie(response);
  response.headers.set("Cache-Control", "no-store");

  return response;
}
