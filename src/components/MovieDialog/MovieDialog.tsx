
"use client";

import {
  useState,
  type FormEvent,
} from "react";

import Image from "next/image";

import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Switch,
  TextField,
} from "@mui/material";

import MovieSearch from
  "@/components/MovieSearch/MovieSearch";

import type { Movie } from "@/types/movie";
import type { TmdbMovieDetails } from "@/types/tmdb";

import styles from "./MovieDialog.module.css";

type MovieForm = {
  title: string;
  year: string;
  duration: string;
  genres: string;
  rating: string;
  watched: boolean;
  favorite: boolean;
};

type Props = {
  movie: Movie | null;
  onClose: () => void;
  onSave: (movie: Movie) => void;
};

export default function MovieDialog({
  movie,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState<MovieForm>({
    title: movie?.title ?? "",
    year: movie ? String(movie.year) : "",
    duration: movie
      ? String(movie.duration)
      : "",
    genres: movie?.genres.join(", ") ?? "",
    rating:
      movie?.rating === null || movie === null
        ? ""
        : String(movie.rating),
    watched: movie?.watched ?? false,
    favorite: movie?.favorite ?? false,
  });

  const [poster, setPoster] = useState(
    movie?.poster ?? ""
  );

  const [tmdbId, setTmdbId] = useState<
    number | undefined
  >(movie?.tmdbId);

  const [overview, setOverview] = useState(
    movie?.overview ?? ""
  );

  const [error, setError] = useState("");

  function applyTmdbMovie(
    selected: TmdbMovieDetails
  ) {
    setForm((current) => ({
      ...current,
      title: selected.title,
      year: selected.year
        ? String(selected.year)
        : "",
      duration: selected.duration
        ? String(selected.duration)
        : "",
      genres: selected.genres.join(", "),
    }));

    setPoster(selected.poster);
    setTmdbId(selected.id);
    setOverview(selected.overview);
    setError("");
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const title = form.title.trim();
    const year = Number(form.year);
    const duration = Number(form.duration);

    const rating =
      form.rating.trim() === ""
        ? null
        : Number(form.rating);

    if (
      !title ||
      !form.year.trim() ||
      !Number.isInteger(year) ||
      year < 1888 ||
      year > 2100 ||
      !form.duration.trim() ||
      !Number.isInteger(duration) ||
      duration <= 0 ||
      (
        rating !== null &&
        (
          !Number.isFinite(rating) ||
          rating < 0 ||
          rating > 10
        )
      )
    ) {
      setError(
        "Перевір назву, рік, тривалість та оцінку (0–10)."
      );
      return;
    }

    onSave({
      id: movie?.id ?? crypto.randomUUID(),
      title,
      year,
      duration,

      genres: [
        ...new Set(
          form.genres
            .split(",")
            .map((genre) => genre.trim())
            .filter(Boolean)
        ),
      ],

      rating,
      watched: form.watched,
      favorite: form.favorite,
      poster,
      tmdbId,
      overview,
    });
  }

  return (
    <Dialog
      open
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          className: styles.dialogPaper,
        },
      }}
    >
      <DialogTitle
        className={styles.dialogTitle}
      >
        {movie
          ? "Редагувати фільм"
          : "Додати фільм"}
      </DialogTitle>

      <form
        onSubmit={handleSubmit}
        noValidate
      >
        <DialogContent
          className={styles.dialogContent}
        >
          <p className={styles.subtitle}>
            Шукай у TMDB або заповнюй
            дані вручну.
          </p>

          <MovieSearch
            initialQuery={movie?.title}
            onSelect={applyTmdbMovie}
          />

          {poster && (
            <div className={styles.selectedMovie}>
              <Image
                src={poster}
                alt={`Постер: ${form.title}`}
                width={92}
                height={138}
                className={styles.selectedPoster}
              />

              <div>
                <strong>
                  Обраний фільм
                </strong>

                <p>{form.title}</p>

                {overview && (
                  <p className={styles.selectedOverview}>
                    {overview}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className={styles.fields}>
            <div className={styles.fieldFull}>
              <label
                className={styles.label}
                htmlFor="movie-title"
              >
                Назва фільму *
              </label>

              <TextField
                id="movie-title"
                value={form.title}
                placeholder="The Devil Wears Prada"
                onChange={(event) =>
                  setForm({
                    ...form,
                    title: event.target.value,
                  })
                }
                required
                fullWidth
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label
                className={styles.label}
                htmlFor="movie-year"
              >
                Рік випуску *
              </label>

              <TextField
                id="movie-year"
                value={form.year}
                type="number"
                placeholder="2006"
                onChange={(event) =>
                  setForm({
                    ...form,
                    year: event.target.value,
                  })
                }
                required
                fullWidth
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label
                className={styles.label}
                htmlFor="movie-duration"
              >
                Тривалість, хв *
              </label>

              <TextField
                id="movie-duration"
                value={form.duration}
                type="number"
                placeholder="109"
                onChange={(event) =>
                  setForm({
                    ...form,
                    duration: event.target.value,
                  })
                }
                required
                fullWidth
                className={styles.input}
              />
            </div>

            <div className={styles.fieldFull}>
              <label
                className={styles.label}
                htmlFor="movie-genres"
              >
                Жанри
              </label>

              <TextField
                id="movie-genres"
                value={form.genres}
                placeholder="Комедія, Драма"
                onChange={(event) =>
                  setForm({
                    ...form,
                    genres: event.target.value,
                  })
                }
                fullWidth
                className={styles.input}
              />
            </div>

            <div className={styles.fieldFull}>
              <label
                className={styles.label}
                htmlFor="movie-rating"
              >
                Моя оцінка (0–10)
              </label>

              <TextField
                id="movie-rating"
                value={form.rating}
                type="number"
                placeholder="10"
                onChange={(event) =>
                  setForm({
                    ...form,
                    rating: event.target.value,
                  })
                }
                fullWidth
                className={styles.input}
              />
            </div>

            <div className={styles.toggleBox}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.watched}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        watched: event.target.checked,
                      })
                    }
                  />
                }
                label="Переглянуто"
              />
            </div>

            <div className={styles.toggleBox}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.favorite}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        favorite: event.target.checked,
                      })
                    }
                  />
                }
                label="Улюблений фільм"
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className={styles.error}
            >
              {error}
            </p>
          )}
        </DialogContent>

        <DialogActions
          className={styles.dialogActions}
        >
          <Button
            type="button"
            onClick={onClose}
            className={styles.cancelButton}
          >
            Скасувати
          </Button>

          <Button
            type="submit"
            variant="contained"
            className={styles.saveButton}
          >
            Зберегти
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
