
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

  const record = await prisma.collection.findFirst({
    where: { id, userId: user.id },
    include: collectionInclude,
  });

  if (!record) {
    return NextResponse.json(
      { error: "Колекцію не знайдено." },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { collection: toCollection(record) },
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
    const record = await prisma.$transaction(
      async (tx) => {
        const existing = await tx.collection.findFirst({
          where: { id, userId: user.id },
        });

        if (!existing) return null;

        const count = await tx.movie.count({
          where: {
            userId: user.id,
            id: { in: movieIds },
          },
        });

        if (count !== movieIds.length) {
          throw new Error("MOVIES_NOT_OWNED");
        }

        await tx.collection.update({
          where: { id },
          data: { name, description },
        });

        await tx.collectionMovie.deleteMany({
          where: { collectionId: id },
        });

        if (movieIds.length > 0) {
          await tx.collectionMovie.createMany({
            data: movieIds.map((movieId) => ({
              collectionId: id,
              movieId,
            })),
          });
        }

        return tx.collection.findUniqueOrThrow({
          where: { id },
          include: collectionInclude,
        });
      }
    );

    if (!record) {
      return NextResponse.json(
        { error: "Колекцію не знайдено." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      collection: toCollection(record),
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "MOVIES_NOT_OWNED"
    ) {
      return NextResponse.json(
        { error: "Деякі фільми недоступні." },
        { status: 400 }
      );
    }

    console.error("PATCH collection:", error);

    return NextResponse.json(
      { error: "Не вдалося змінити колекцію." },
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
    const result = await prisma.collection.deleteMany({
      where: { id, userId: user.id },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { error: "Колекцію не знайдено." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE collection:", error);

    return NextResponse.json(
      { error: "Не вдалося видалити колекцію." },
      { status: 500 }
    );
  }
}
