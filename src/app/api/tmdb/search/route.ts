import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  TmdbApiError,
  tmdbRequest,
  buildPosterUrl,
  yearFromDate,
  type TmdbSearchResponse,
} from "@/lib/tmdb/server";

import type {
  TmdbSearchResult,
} from "@/types/tmdb";

import { getCurrentUser } from "@/lib/auth/session";
import { unauthorized } from "@/lib/auth/security";

export async function GET(request: NextRequest) {
  const query =
    request.nextUrl.searchParams
      .get("query")
      ?.trim() ?? "";

  if (query.length < 2 || query.length > 100) {
    return NextResponse.json(
      {
        error: "Введи від 2 до 100 символів.",
      },
      { status: 400 }
    );
  }

  try {
    const data =
      await tmdbRequest<TmdbSearchResponse>(
        "search/movie",
        {
          query,
          page: "1",
          include_adult: "false",
        }
      );

    const results: TmdbSearchResult[] =
      data.results.slice(0, 12).map((movie) => ({
        id: movie.id,
        title: movie.title,
        year: yearFromDate(movie.release_date),
        poster: buildPosterUrl(
          movie.poster_path
        ),
        overview: movie.overview ?? "",
      }));

    return NextResponse.json({
      results,
    });
  } catch (error) {
    const status =
      error instanceof TmdbApiError
        ? error.status
        : 500;

    const message =
      error instanceof Error
        ? error.message
        : "Помилка пошуку.";

    return NextResponse.json(
      { error: message },
      { status }
    );
  }
}
