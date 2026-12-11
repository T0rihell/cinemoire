
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

import {
  collectionInclude,
  toCollection,
} from "@/lib/collections/mapper";

import {
  collectionInputSchema,
} from "@/lib/collections/validation";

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
    const records = await prisma.collection.findMany({
      where: { userId: user.id },
      include: collectionInclude,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(
      { collections: records.map(toCollection) },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("GET collections:", error);

    return NextResponse.json(
      { error: "Не вдалося завантажити колекції." },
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

  const result = collectionInputSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      { error: "Некоректні дані колекції." },
      { status: 400 }
    );
  }

  const { name, description } = result.data;
  const movieIds = [...new Set(result.data.movieIds)];

  try {
    const count = await prisma.movie.count({
      where: {
        userId: user.id,
        id: { in: movieIds },
      },
    });

    if (count !== movieIds.length) {
      return NextResponse.json(
        { error: "Деякі фільми недоступні." },
        { status: 400 }
      );
    }

    const record = await prisma.collection.create({
      data: {
        userId: user.id,
        name,
        description,
        movies: {
          create: movieIds.map((movieId) => ({
            movie: {
              connect: { id: movieId },
            },
          })),
        },
      },
      include: collectionInclude,
    });

    return NextResponse.json(
      { collection: toCollection(record) },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST collections:", error);

    return NextResponse.json(
      { error: "Не вдалося створити колекцію." },
      { status: 500 }
    );
  }
}
