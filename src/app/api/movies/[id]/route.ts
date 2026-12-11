
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { toMovie } from "@/lib/movies/mapper";
import { movieInputSchema } from "@/lib/movies/validation";

import { getCurrentUser } from "@/lib/auth/session";
import {
  checkOrigin,
  unauthorized,
} from "@/lib/auth/security";

export const runtime = "nodejs";

type Context = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  context: Context
) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();

  const { id } = await context.params;

  const record = await prisma.movie.findFirst({
    where: { id, userId: user.id },
  });

  if (!record) {
    return NextResponse.json(
      { error: "Фільм не знайдено." },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { movie: toMovie(record) },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(
  request: Request,
  context: Context
) {
  const originError = checkOrigin(request);
  if (originError) return originError;

  const user = await getCurrentUser();
  if (!user) return unauthorized();

  const { id } = await context.params;
  const body: unknown = await request.json()
    .catch(() => null);

  const result = movieInputSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Некоректні дані фільму." },
      { status: 400 }
    );
  }

  try {
    const value = result.data;

    const updated = await prisma.movie.updateMany({
      where: { id, userId: user.id },
      data: {
        title: value.title,
        year: value.year,
        duration: value.duration,
        poster: value.poster,
        genres: JSON.stringify(value.genres),
        rating: value.rating,
        watched: value.watched,
        favorite: value.favorite,
        tmdbId: value.tmdbId ?? null,
        overview: value.overview ?? "",
      },
    });

    if (updated.count === 0) {
      return NextResponse.json(
        { error: "Фільм не знайдено." },
        { status: 404 }
      );
    }

    const record = await prisma.movie.findFirstOrThrow({
      where: { id, userId: user.id },
    });

    return NextResponse.json({
      movie: toMovie(record),
    });
  } catch (error) {
    console.error("PATCH movie:", error);

    return NextResponse.json(
      { error: "Не вдалося змінити фільм." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  context: Context
) {
  const originError = checkOrigin(request);
  if (originError) return originError;

  const user = await getCurrentUser();
  if (!user) return unauthorized();

  const { id } = await context.params;

  try {
    const result = await prisma.movie.deleteMany({
      where: { id, userId: user.id },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { error: "Фільм не знайдено." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE movie:", error);

    return NextResponse.json(
      { error: "Не вдалося видалити фільм." },
      { status: 500 }
    );
  }
}
