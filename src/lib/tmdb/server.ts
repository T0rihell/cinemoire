
import "server-only";

type TmdbSearchMovie = {
  id: number;
  title: string;
  release_date?: string;
  poster_path: string | null;
  overview?: string;
};

export type TmdbDetailsMovie = TmdbSearchMovie & {
  runtime: number | null;
  genres: {
    id: number;
    name: string;
  }[];
};

export type TmdbSearchResponse = {
  results: TmdbSearchMovie[];
};

export class TmdbApiError extends Error {
  constructor(
    message: string,
    public status: number
  ) {
    super(message);
    this.name = "TmdbApiError";
  }
}

export async function tmdbRequest<T>(
  path: string,
  params: Record<string, string> = {}
): Promise<T> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;

  if (!token) {
    throw new TmdbApiError(
      "TMDB_READ_ACCESS_TOKEN відсутній у .env.local",
      503
    );
  }

  const url = new URL(
    `https://api.themoviedb.org/3/${path}`
  );

  url.searchParams.set("language", "uk-UA");

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  let response: Response;

  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });
  } catch {
    throw new TmdbApiError(
      "Не вдалося з'єднатися з TMDB.",
      502
    );
  }

  if (!response.ok) {
    const status =
      response.status === 401 ? 503 : 502;

    const message =
      response.status === 401
        ? "TMDB відхилив токен. Перевір .env.local."
        : `TMDB повернув помилку HTTP ${response.status}.`;

    throw new TmdbApiError(message, status);
  }

  return (await response.json()) as T;
}

export function buildPosterUrl(
  path: string | null
): string {
  if (
    !path ||
    !/^\/[\w-]+\.(?:jpg|jpeg|png|webp)$/i.test(path)
  ) {
    return "";
  }

  return `https://image.tmdb.org/t/p/w500${path}`;
}

export function yearFromDate(
  date: string | undefined
): number | null {
  if (!date) return null;

  const match = /^(\d{4})-\d{2}-\d{2}$/.exec(date);

  return match ? Number(match[1]) : null;
}
