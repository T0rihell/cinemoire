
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
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();

  try {
    const records = await prisma.movie.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(
      { movies: records.map(toMovie) },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("GET movies:", error);

    return NextResponse.json(
      { error: "Не вдалося завантажити фільми." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const originError = checkOrigin(request);
  if (originError) return originError;

  const user = await getCurrentUser();
  if (!user) return unauthorized();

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

    const record = await prisma.movie.create({
      data: {
        userId: user.id,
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

    return NextResponse.json(
      { movie: toMovie(record) },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST movies:", error);

    return NextResponse.json(
      { error: "Не вдалося створити фільм." },
      { status: 500 }
    );
  }
}
