
import { NextResponse } from "next/server";

export function checkOrigin(request: Request) {
  const origin = request.headers.get("origin");

  if (origin === new URL(request.url).origin) {
    return null;
  }

  return NextResponse.json(
    { error: "Недозволене джерело запиту." },
    { status: 403 }
  );
}

export function unauthorized() {
  return NextResponse.json(
    { error: "Необхідно увійти в обліковий запис." },
    { status: 401 }
  );
}
