
import { NextResponse } from "next/server";
import { compare } from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/auth/validation";
import {
  createSession,
  setSessionCookie,
} from "@/lib/auth/session";
import { checkOrigin } from "@/lib/auth/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const originError = checkOrigin(request);
  if (originError) return originError;

  const body: unknown = await request.json()
    .catch(() => null);

  const result = loginSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Некоректні облікові дані." },
      { status: 400 }
    );
  }

  const { email, password } = result.data;

  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    const validPassword = user
      ? await compare(password, user.passwordHash)
      : false;

    if (!user || !validPassword) {
      return NextResponse.json(
        { error: "Неправильний email або пароль." },
        { status: 401 }
      );
    }

    const { token } = await createSession(user.id);

    const response = NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });

    setSessionCookie(response, token);
    response.headers.set("Cache-Control", "no-store");

    return response;
  } catch (error) {
    console.error("Login:", error);

    return NextResponse.json(
      { error: "Помилка входу." },
      { status: 500 }
    );
  }
}
