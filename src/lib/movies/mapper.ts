
import type {
  Movie as DatabaseMovie,
} from "@/generated/prisma/client";

import type { Movie } from "@/types/movie";

export function toMovie(record: DatabaseMovie): Movie {
  let genres: string[] = [];

  try {
    const parsed: unknown = JSON.parse(record.genres);

    if (Array.isArray(parsed)) {
      genres = parsed.filter(
        (item): item is string =>
          typeof item === "string"
      );
    }
  } catch {
    genres = [];
  }

  return {
    id: record.id,
    title: record.title,
    year: record.year,
    duration: record.duration,
    poster: record.poster,
    genres,
    rating: record.rating,
    watched: record.watched,
    favorite: record.favorite,
    tmdbId: record.tmdbId ?? undefined,
    overview: record.overview,
  };
}
