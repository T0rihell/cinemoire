
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Header from "@/components/Header/Header";

import MovieNightForm from
  "@/components/MovieNightForm/MovieNightForm";

import MovieNightResults from
  "@/components/MovieNightResults/MovieNightResults";

import {
  buildMovieNightPlan,
  formatDuration,
} from "@/lib/movie-night/planner";

import type { Movie } from "@/types/movie";
import type { Collection } from "@/types/collection";

import type {
  MovieNightOptions,
  MovieNightPlan,
} from "@/types/movie-night";

import styles from "./movie-night.module.css";

type MoviesResponse = {
  movies?: Movie[];
  error?: string;
};

type CollectionsResponse = {
  collections?: Collection[];
  error?: string;
};

const initialOptions: MovieNightOptions = {
  timeLimit: 240,
  breakMinutes: 15,
  maxMovies: 3,
  genre: "",
  minRating: 0,
  onlyUnwatched: true,
  startTime: "19:00",
  collectionId: "",
};

export default function MovieNightPage() {
  const [movies, setMovies] = useState<Movie[]>([]);

  const [collections, setCollections] =
    useState<Collection[]>([]);

  const [options, setOptions] =
    useState<MovieNightOptions>(initialOptions);

  const [plan, setPlan] =
    useState<MovieNightPlan | null>(null);

  const [generated, setGenerated] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Завантажуємо фільми та колекції через REST API
  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setError("");

      try {
        const [moviesResponse, collectionsResponse] =
          await Promise.all([
            fetch("/api/movies", {
              signal: controller.signal,
              cache: "no-store",
            }),

            fetch("/api/collections", {
              signal: controller.signal,
              cache: "no-store",
            }),
          ]);

        if (
          !moviesResponse.ok ||
          !collectionsResponse.ok
        ) {
          throw new Error(
            "Не вдалося завантажити дані фільмотеки."
          );
        }

        const moviesData: MoviesResponse =
          await moviesResponse.json();

        const collectionsData: CollectionsResponse =
          await collectionsResponse.json();

        if (
          !Array.isArray(moviesData.movies) ||
          !Array.isArray(collectionsData.collections)
        ) {
          throw new Error(
            "Сервер повернув некоректні дані."
          );
        }

        if (!controller.signal.aborted) {
          setMovies(moviesData.movies);
          setCollections(
            collectionsData.collections
          );
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Помилка завантаження."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadData();

    return () => controller.abort();
  }, []);

  // Визначаємо джерело фільмів
  const selectedCollection = collections.find(
    (collection) =>
      collection.id === options.collectionId
  );

  const collectionMovieIds = new Set(
    selectedCollection?.movies.map(
      (movie) => movie.id
    ) ?? []
  );

  const sourceMovies = options.collectionId
    ? movies.filter((movie) =>
        collectionMovieIds.has(movie.id)
      )
    : movies;

  // Список жанрів створюємо динамічно
  const genres = [
    ...new Set(
      sourceMovies.flatMap((movie) => movie.genres)
    ),
  ]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "uk"));

  // При зміні налаштувань скидаємо старий результат
  function handleOptionsChange(
    nextOptions: MovieNightOptions
  ) {
    setOptions(nextOptions);
    setPlan(null);
    setGenerated(false);
  }

  // Запускаємо алгоритм динамічного програмування
  function handleGenerate() {
    const newPlan = buildMovieNightPlan(
      sourceMovies,
      options
    );

    setPlan(newPlan);
    setGenerated(true);
  }

  // Збереження результату в SQLite як Collection
  async function handleSaveCollection(name: string) {
    if (!plan) {
      throw new Error(
        "Спочатку сформуй кінопідбірку."
      );
    }

    const movieIds = plan.items.map(
      (item) => item.movie.id
    );

    const description =
      `Автоматична кінопідбірка Cinémoire. ` +
      `${plan.items.length} фільмів, ` +
      `тривалість ${formatDuration(plan.usedMinutes)} ` +
      `(разом із перервами).`;

    const response = await fetch(
      "/api/collections",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          description,
          movieIds,
        }),
      }
    );

    const data: {
      collection?: Collection;
      error?: string;
    } = await response.json();

    if (!response.ok || !data.collection) {
      throw new Error(
        data.error ||
          "Не вдалося зберегти кінопідбірку."
      );
    }
  }

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <div className={styles.pageHeading}>
          <span className={styles.eyebrow}>
            CINÉMOIRE · MOVIE NIGHT
          </span>

          <h1>Мій кіновечір</h1>

          <p>
            Дозволь Cinémoire скласти твою
            ідеальну кінопрограму. Обери час,
            жанри та вподобання — решту зробить
            наш алгоритм.
          </p>
        </div>

        {loading ? (
          <div className={styles.loading}>
            Завантажуємо твою фільмотеку...
          </div>
        ) : error ? (
          <div
            className={styles.error}
            role="alert"
          >
            {error}
          </div>
        ) : movies.length === 0 ? (
          <div className={styles.emptyLibrary}>
            <span>🎬</span>

            <h2>Спочатку додай фільми</h2>

            <p>
              Для формування кіновечора потрібна
              хоча б одна стрічка у твоїй фільмотеці.
            </p>

            <Link href="/movies">
              Перейти до фільмотеки
            </Link>
          </div>
        ) : (
          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <MovieNightForm
                options={options}
                collections={collections}
                genres={genres}
                moviesCount={sourceMovies.length}
                onChange={handleOptionsChange}
                onGenerate={handleGenerate}
              />
            </aside>

            <div className={styles.resultArea}>
              {plan ? (
                <MovieNightResults
                  plan={plan}
                  options={options}
                  onSaveCollection={
                    handleSaveCollection
                  }
                />
              ) : generated ? (
                <div className={styles.placeholder}>
                  <span className={styles.placeholderIcon}>
                    🎞️
                  </span>

                  <h2>
                    Не вдалося сформувати добірку
                  </h2>

                  <p>
                    За вибраними параметрами немає
                    відповідних фільмів. Спробуй
                    збільшити доступний час,
                    змінити жанр або дозволити
                    вже переглянуті фільми.
                  </p>
                </div>
              ) : (
                <div className={styles.placeholder}>
                  <span className={styles.placeholderIcon}>
                    🍿
                  </span>

                  <h2>
                    Твій кіновечір починається тут
                  </h2>

                  <p>
                    Налаштуй параметри ліворуч і
                    натисни «Сформувати кіновечір».
                    Тут з'являться підібрані фільми,
                    розклад і підрахунок часу.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
