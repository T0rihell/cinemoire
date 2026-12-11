import { NextResponse } from "next/server";

export function checkOrigin(request: Request) {
  const requestOrigin = request.headers.get("origin");

  const configuredOrigin = process.env.APP_ORIGIN;

  let allowedOrigin: string;

  try {
    allowedOrigin = configuredOrigin
      ? new URL(configuredOrigin).origin
      : new URL(request.url).origin;
  } catch {
    return NextResponse.json(
      { error: "Помилка конфігурації сервера." },
      { status: 500 }
    );
  }

  if (requestOrigin === allowedOrigin) {
    return null;
  }

  return NextResponse.json(
    { error: "Недозволене джерело запиту." },
    { status: 403 }
  );
}

export function unauthorized() {
  return NextResponse.json(
    {
      error: "Необхідно увійти в обліковий запис.",
    },
    { status: 401 }
  );
}
