
"use client";

import { useState } from "react";
import Image from "next/image";

import type {
  TmdbMovieDetails,
  TmdbSearchResult,
} from "@/types/tmdb";

import styles from "./MovieSearch.module.css";

type Props = {
  initialQuery?: string;
  onSelect: (movie: TmdbMovieDetails) => void;
};

export default function MovieSearch({
  initialQuery = "",
  onSelect,
}: Props) {
  const [query, setQuery] = useState(initialQuery);

  const [results, setResults] = useState<
    TmdbSearchResult[]
  >([]);

  const [searching, setSearching] = useState(false);
  const [loadingId, setLoadingId] =
    useState<number | null>(null);

  const [message, setMessage] = useState("");
  const [searched, setSearched] = useState(false);

  async function searchMovies() {
    const term = query.trim();

    if (term.length < 2 || term.length > 100) {
      setMessage(
        "Введи від 2 до 100 символів для пошуку."
      );
      return;
    }

    setSearching(true);
    setMessage("");
    setSearched(false);
    setResults([]);

    try {
      const response = await fetch(
        `/api/tmdb/search?query=${
          encodeURIComponent(term)
        }`
      );

      const data: {
        results?: TmdbSearchResult[];
        error?: string;
      } = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Не вдалося знайти фільми."
        );
      }

      setResults(data.results ?? []);
      setSearched(true);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Помилка пошуку."
      );
    } finally {
      setSearching(false);
    }
  }

  async function selectMovie(id: number) {
    setLoadingId(id);
    setMessage("");

    try {
      const response = await fetch(
        `/api/tmdb/movie/${id}`
      );

      const data: {
        movie?: TmdbMovieDetails;
        error?: string;
      } = await response.json();

      if (!response.ok || !data.movie) {
        throw new Error(
          data.error ||
            "Не вдалося отримати інформацію про фільм."
        );
      }

      onSelect(data.movie);

      setResults([]);
      setSearched(false);

      setMessage(
        `Дані про «${data.movie.title}» завантажено. ` +
        "Перевір форму нижче."
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Помилка завантаження."
      );
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <section
      className={styles.wrapper}
      aria-label="Пошук фільмів у TMDB"
    >
      <h3 className={styles.heading}>
        Знайти фільм у TMDB
      </h3>

      <p className={styles.hint}>
        Назва, рік, жанри, тривалість і постер
        заповняться автоматично.
      </p>

      <div className={styles.searchRow}>
        <input
          className={styles.searchInput}
          value={query}
          onChange={(event) =>
            setQuery(event.target.value)
          }
          placeholder="Наприклад, The Devil Wears Prada"
          aria-label="Назва фільму для пошуку"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();

              if (
                !searching &&
                loadingId === null
              ) {
                void searchMovies();
              }
            }
          }}
        />

        <button
          type="button"
          className={styles.searchButton}
          disabled={
            searching || loadingId !== null
          }
          onClick={() => void searchMovies()}
        >
          {searching ? "Пошук…" : "Знайти"}
        </button>
      </div>

      {message && (
        <p
          className={styles.message}
          role="status"
        >
          {message}
        </p>
      )}

      {searched && results.length === 0 && (
        <p className={styles.message}>
          Нічого не знайдено. Можеш заповнити
          форму вручну.
        </p>
      )}

      {results.length > 0 && (
        <ul className={styles.results}>
          {results.map((movie) => (
            <li key={movie.id}>
              <button
                type="button"
                className={styles.resultButton}
                onClick={() =>
                  void selectMovie(movie.id)
                }
                disabled={loadingId !== null}
              >
                <span className={styles.poster}>
                  {movie.poster ? (
                    <Image
                      src={movie.poster}
                      width={50}
                      height={75}
                      alt=""
                      className={styles.posterImage}
                    />
                  ) : (
                    "🎬"
                  )}
                </span>

                <span className={styles.resultText}>
                  <strong>{movie.title}</strong>

                  <small>
                    {movie.year ?? "Рік невідомий"}
                  </small>
                </span>

                <span className={styles.choose}>
                  {loadingId === movie.id
                    ? "Завантаження…"
                    : "Обрати"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
