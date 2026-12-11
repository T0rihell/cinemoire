
"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@mui/material";

import Header from "@/components/Header/Header";
import MovieCard from "@/components/MovieCard/MovieCard";
import MovieDialog from "@/components/MovieDialog/MovieDialog";

import MovieFilters, {
  type MovieFilter,
} from "@/components/MovieFilters/MovieFilters";

import {
  useAppDispatch,
  useAppSelector,
} from "@/lib/hooks";

import {
  setMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} from "@/lib/features/movies/moviesSlice";

import type { Movie } from "@/types/movie";

import styles from "./movies.module.css";

type MovieResponse = {
  movie?: Movie;
  error?: string;
};

export default function MoviesPage() {
  const dispatch = useAppDispatch();

  const movies = useAppSelector(
    (state) => state.movies.items
  );

  const [search, setSearch] = useState("");

  const [filter, setFilter] =
    useState<MovieFilter>("all");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [editingMovie, setEditingMovie] =
    useState<Movie | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const savingRef = useRef(false);

  // Завантаження фільмів із SQLite через API
  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      setLoading(true);
      setLoadError("");

      try {
        const response = await fetch("/api/movies", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            "Не вдалося завантажити фільми."
          );
        }

        const data: { movies: Movie[] } =
          await response.json();

        if (!controller.signal.aborted) {
          dispatch(setMovies(data.movies));
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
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

    void loadMovies();

    return () => controller.abort();
  }, [dispatch]);

  // Пошук і фільтрація
  const filteredMovies = movies.filter((movie) => {
    const query = search.trim().toLowerCase();

    const matchesSearch =
      movie.title.toLowerCase().includes(query) ||
      movie.genres.some((genre) =>
        genre.toLowerCase().includes(query)
      );

    const matchesFilter =
      filter === "all" ||
      (filter === "watched" && movie.watched) ||
      (filter === "favorites" && movie.favorite);

    return matchesSearch && matchesFilter;
  });

  function openAdd() {
    setEditingMovie(null);
    setDialogOpen(true);
  }

  function openEdit(movie: Movie) {
    setEditingMovie(movie);
    setDialogOpen(true);
  }

  function closeDialog() {
    if (savingRef.current) return;

    setDialogOpen(false);
    setEditingMovie(null);
  }

  // Збереження фільму в SQLite
  async function handleSave(movie: Movie) {
    if (savingRef.current) return;

    savingRef.current = true;

    const isEditing = editingMovie !== null;

    try {
      const url = isEditing
        ? `/api/movies/${editingMovie.id}`
        : "/api/movies";

      const response = await fetch(url, {
        method: isEditing ? "PATCH" : "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(movie),
      });

      const data: MovieResponse =
        await response.json();

      if (!response.ok || !data.movie) {
        throw new Error(
          data.error ||
            "Не вдалося зберегти фільм."
        );
      }

      // Оновлюємо Redux лише після успішного API
      if (isEditing) {
        dispatch(updateMovie(data.movie));
      } else {
        dispatch(addMovie(data.movie));
      }

      setDialogOpen(false);
      setEditingMovie(null);
    } catch (error) {
      window.alert(
        error instanceof Error
          ? error.message
          : "Помилка збереження."
      );
    } finally {
      savingRef.current = false;
    }
  }

  // Видалення з SQLite
  async function handleDelete(movie: Movie) {
    if (
      !window.confirm(
        `Видалити «${movie.title}»?`
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `/api/movies/${movie.id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error(
          "Не вдалося видалити фільм."
        );
      }

      dispatch(deleteMovie(movie.id));
    } catch (error) {
      window.alert(
        error instanceof Error
          ? error.message
          : "Помилка видалення."
      );
    }
  }

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <div className={styles.headingRow}>
          <div>
            <h1 className={styles.title}>
              Моя фільмотека
            </h1>

            <p className={styles.intro}>
              Зберігай улюблені кінематографічні
              історії.
            </p>
          </div>

          <Button
            variant="contained"
            className={styles.addButton}
            onClick={openAdd}
            disabled={loading || Boolean(loadError)}
          >
            + Додати фільм
          </Button>
        </div>

        <MovieFilters
          search={search}
          filter={filter}
          onSearchChange={setSearch}
          onFilterChange={setFilter}
        />

        {loading ? (
          <p className={styles.loading}>
            Завантаження фільмотеки...
          </p>
        ) : loadError ? (
          <p className={styles.error} role="alert">
            {loadError}
          </p>
        ) : (
          <>
            <p className={styles.count}>
              Знайдено фільмів:{" "}
              {filteredMovies.length}
            </p>

            {filteredMovies.length === 0 ? (
              <div className={styles.empty}>
                <h2>
                  {movies.length === 0
                    ? "Фільмотека поки порожня"
                    : "Нічого не знайдено"}
                </h2>

                <p>
                  {movies.length === 0
                    ? "Додай свій перший фільм."
                    : "Спробуй змінити параметри пошуку."}
                </p>
              </div>
            ) : (
              <div className={styles.grid}>
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onEdit={openEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {dialogOpen && (
          <MovieDialog
            key={editingMovie?.id ?? "new"}
            movie={editingMovie}
            onClose={closeDialog}
            onSave={handleSave}
          />
        )}
      </main>
    </div>
  );
}
