
import { NextResponse } from "next/server";
import { hash } from "bcryptjs";

import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/auth/validation";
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

  const result = registerSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Перевір ім'я, email і пароль." },
      { status: 400 }
    );
  }

  const { name, email, password } = result.data;

  try {
    const existing = await prisma.user.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Ця електронна пошта вже зареєстрована." },
        { status: 409 }
      );
    }

    const passwordHash = await hash(password, 12);

    const user = await prisma.user.create({
      data: { name, email, passwordHash },
    });

    const { token } = await createSession(user.id);

    const response = NextResponse.json(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 }
    );

    setSessionCookie(response, token);
    response.headers.set("Cache-Control", "no-store");

    return response;
  } catch (error) {
    console.error("Register:", error);

    return NextResponse.json(
      { error: "Не вдалося створити обліковий запис." },
      { status: 500 }
    );
  }
}
