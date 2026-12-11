
import { NextResponse } from "next/server";

import {
  TmdbApiError,
  tmdbRequest,
  buildPosterUrl,
  yearFromDate,
  type TmdbDetailsMovie,
} from "@/lib/tmdb/server";

import type {
  TmdbMovieDetails,
} from "@/types/tmdb";

import { getCurrentUser } from "@/lib/auth/session";
import { unauthorized } from "@/lib/auth/security";

export async function GET(
  _request: Request,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {
  const { id } = await params;

  if (!/^[1-9]\d{0,9}$/.test(id)) {
    return NextResponse.json(
      {
        error: "Некоректний ID фільму.",
      },
      { status: 400 }
    );
  }

  try {
    const data =
      await tmdbRequest<TmdbDetailsMovie>(
        `movie/${id}`
      );

    const movie: TmdbMovieDetails = {
      id: data.id,
      title: data.title,
      year: yearFromDate(
        data.release_date
      ),
      poster: buildPosterUrl(
        data.poster_path
      ),
      overview: data.overview ?? "",
      genres: data.genres.map(
        (genre) => genre.name
      ),
      duration:
        data.runtime && data.runtime > 0
          ? data.runtime
          : null,
    };

    return NextResponse.json({
      movie,
    });
  } catch (error) {
    const status =
      error instanceof TmdbApiError
        ? error.status
        : 500;

    const message =
      error instanceof Error
        ? error.message
        : "Помилка завантаження.";

    return NextResponse.json(
      { error: message },
      { status }
    );
  }
}
