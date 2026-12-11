
import type { Movie } from "@/types/movie";

import type {
  MovieNightOptions,
  MovieNightPlan,
  PlannedMovie,
} from "@/types/movie-night";

interface EvaluatedMovie {
  movie: Movie;
  score: number;
  reasons: string[];
}

interface Cell {
  value: number;
  indices: number[];
  movieMinutes: number;
}

// Перетворення хвилин на читабельний час
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;

  if (hours === 0) {
    return `${remaining} хв`;
  }

  if (remaining === 0) {
    return `${hours} год`;
  }

  return `${hours} год ${remaining} хв`;
}

// Перетворення часу "19:00" на хвилини від початку доби
function parseStartTime(value: string): number {
  const [hours, minutes] = value.split(":").map(Number);

  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return 19 * 60;
  }

  return hours * 60 + minutes;
}

// Форматування часу, зокрема після опівночі
function formatClock(totalMinutes: number): string {
  const minutesInDay = 24 * 60;

  const days = Math.floor(totalMinutes / minutesInDay);
  const current = totalMinutes % minutesInDay;

  const hours = Math.floor(current / 60);
  const minutes = current % 60;

  const clock =
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}`;

  return days > 0
    ? `${clock} (+${days} день)`
    : clock;
}

// Оцінювання відповідності фільму вподобанням
function evaluateMovie(
  movie: Movie,
  options: MovieNightOptions
): EvaluatedMovie {
  let score = 40;
  const reasons: string[] = [];

  if (
    options.genre &&
    movie.genres.includes(options.genre)
  ) {
    score += 20;
    reasons.push(`Відповідає жанру «${options.genre}»`);
  }

  if (movie.favorite) {
    score += 15;
    reasons.push("Є серед улюблених");
  }

  if (!movie.watched) {
    score += 10;
    reasons.push("Ще не переглянуто");
  }

  if (movie.rating !== null) {
    score += Math.round(movie.rating * 1.5);
    reasons.push(`Твоя оцінка: ${movie.rating}/10`);
  } else {
    score += 8;
    reasons.push("Особисту оцінку ще не встановлено");
  }

  return {
    movie,
    score: Math.min(100, score),
    reasons,
  };
}

// Вибір фільмів відповідно до обмежень
export function filterEligibleMovies(
  movies: Movie[],
  options: MovieNightOptions
): Movie[] {
  return movies.filter((movie) => {
    const validDuration =
      Number.isInteger(movie.duration) &&
      movie.duration > 0 &&
      movie.duration <= options.timeLimit;

    const matchesGenre =
      !options.genre ||
      movie.genres.includes(options.genre);

    const matchesStatus =
      !options.onlyUnwatched || !movie.watched;

    // Фільми без особистої оцінки не виключаємо
    const matchesRating =
      movie.rating === null ||
      movie.rating >= options.minRating;

    return (
      validDuration &&
      matchesGenre &&
      matchesStatus &&
      matchesRating
    );
  });
}

// Головний алгоритм формування кінопідбірки
export function buildMovieNightPlan(
  movies: Movie[],
  options: MovieNightOptions
): MovieNightPlan | null {
  const eligible = filterEligibleMovies(
    movies,
    options
  ).map((movie) => evaluateMovie(movie, options));

  if (eligible.length === 0) {
    return null;
  }

  const maxMovies = Math.min(
    Math.max(1, options.maxMovies),
    5
  );

  // Додаємо одну перерву до місткості:
  // вона компенсує зайву перерву після
  // останнього фільму в DP.
  const capacity =
    options.timeLimit + options.breakMinutes;

  const dp: (Cell | null)[][] = Array.from(
    { length: maxMovies + 1 },
    () => Array<Cell | null>(capacity + 1).fill(null)
  );

  dp[0][0] = {
    value: 0,
    indices: [],
    movieMinutes: 0,
  };

  // Модифікована задача про рюкзак 0/1
  for (let i = 0; i < eligible.length; i++) {
    const current = eligible[i];

    const cost =
      current.movie.duration + options.breakMinutes;

    if (cost > capacity) {
      continue;
    }

    // Оцінка вподобань + бонус за використаний час
    const benefit =
      current.score * 10 + current.movie.duration;

    // Зворотний перебір запобігає
    // повторному вибору одного фільму
    for (
      let count = maxMovies;
      count >= 1;
      count--
    ) {
      for (
        let time = capacity;
        time >= cost;
        time--
      ) {
        const previous = dp[count - 1][time - cost];

        if (!previous) {
          continue;
        }

        const candidateValue =
          previous.value + benefit;

        const existing = dp[count][time];

        if (
          !existing ||
          candidateValue > existing.value
        ) {
          dp[count][time] = {
            value: candidateValue,
            indices: [...previous.indices, i],
            movieMinutes:
              previous.movieMinutes +
              current.movie.duration,
          };
        }
      }
    }
  }

  // Шукаємо найкращий стан серед усіх
  // допустимих кількостей фільмів і тривалостей
  let best: Cell | null = null;

  for (const row of dp) {
    for (const cell of row) {
      if (!cell || cell.indices.length === 0) {
        continue;
      }

      if (
        !best ||
        cell.value > best.value ||
        (
          cell.value === best.value &&
          cell.movieMinutes > best.movieMinutes
        )
      ) {
        best = cell;
      }
    }
  }

  if (!best) {
    return null;
  }

  // Найбільш відповідні фільми ставимо першими
  const selected = best.indices
    .map((index) => eligible[index])
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.movie.title.localeCompare(b.movie.title)
    );

  let currentTime = parseStartTime(
    options.startTime
  );

  const items: PlannedMovie[] = selected.map(
    (entry, index) => {
      if (index > 0) {
        currentTime += options.breakMinutes;
      }

      const startTime = formatClock(currentTime);

      currentTime += entry.movie.duration;

      const endTime = formatClock(currentTime);

      return {
        movie: entry.movie,
        startTime,
        endTime,
        matchScore: entry.score,
        reasons: entry.reasons,
      };
    }
  );

  const movieMinutes = selected.reduce(
    (sum, entry) => sum + entry.movie.duration,
    0
  );

  const breakMinutes =
    Math.max(0, selected.length - 1) *
    options.breakMinutes;

  const usedMinutes = movieMinutes + breakMinutes;

  const averageMatch = Math.round(
    selected.reduce(
      (sum, entry) => sum + entry.score,
      0
    ) / selected.length
  );

  return {
    items,
    movieMinutes,
    breakMinutes,
    usedMinutes,
    freeMinutes: options.timeLimit - usedMinutes,
    averageMatch,
    consideredMovies: eligible.length,
  };
}
