
"use client";

import { useState, type FormEvent } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

import type { Movie } from "@/types/movie";

import type {
  Collection,
  CollectionInput,
} from "@/types/collection";

import styles from "./CollectionDialog.module.css";

type Props = {
  collection: Collection | null;
  availableMovies: Movie[];
  onClose: () => void;
  onSave: (input: CollectionInput) => Promise<void>;
};

export default function CollectionDialog({
  collection,
  availableMovies,
  onClose,
  onSave,
}: Props) {
  const [name, setName] = useState(
    collection?.name ?? ""
  );

  const [description, setDescription] = useState(
    collection?.description ?? ""
  );

  const [selectedIds, setSelectedIds] = useState<string[]>(
    collection?.movies.map((movie) => movie.id) ?? []
  );

  const [movieSearch, setMovieSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const filteredMovies = availableMovies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(
        movieSearch.trim().toLowerCase()
      )
  );

  function toggleMovie(movieId: string) {
    setSelectedIds((current) => {
      if (current.includes(movieId)) {
        return current.filter((id) => id !== movieId);
      }

      return [...current, movieId];
    });
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (saving) return;

    if (!name.trim()) {
      setError("Введи назву колекції.");
      return;
    }

    setError("");
    setSaving(true);

    try {
      await onSave({
        name: name.trim(),
        description: description.trim(),
        movieIds: selectedIds,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Не вдалося зберегти колекцію."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog
      open
      onClose={() => {
        if (!saving) onClose();
      }}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          className: styles.dialogPaper,
        },
      }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle className={styles.dialogTitle}>
          {collection
            ? "Редагувати колекцію"
            : "Нова колекція"}
        </DialogTitle>

        <DialogContent className={styles.dialogContent}>
          <p className={styles.subtitle}>
            Створи власну тематичну добірку
            улюблених фільмів.
          </p>

          <div className={styles.field}>
            <label htmlFor="collection-name">
              Назва колекції *
            </label>

            <input
              id="collection-name"
              className={styles.input}
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Наприклад, Comfort Movies"
              maxLength={100}
              required
              disabled={saving}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="collection-description">
              Опис
            </label>

            <textarea
              id="collection-description"
              className={styles.textarea}
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Розкажи про цю добірку..."
              rows={3}
              maxLength={500}
              disabled={saving}
            />
          </div>

          <div className={styles.movieSection}>
            <div className={styles.sectionHeading}>
              <h3>Фільми в колекції</h3>

              <span>
                Обрано: {selectedIds.length}
              </span>
            </div>

            <input
              type="search"
              className={styles.input}
              value={movieSearch}
              onChange={(event) =>
                setMovieSearch(event.target.value)
              }
              placeholder="Знайти фільм..."
              aria-label="Пошук фільмів для колекції"
              disabled={saving}
            />

            {availableMovies.length === 0 ? (
              <p className={styles.emptyMovies}>
                У твоїй фільмотеці ще немає фільмів.
                Можна створити порожню колекцію
                й додати їх пізніше.
              </p>
            ) : filteredMovies.length === 0 ? (
              <p className={styles.emptyMovies}>
                За цим запитом фільмів не знайдено.
              </p>
            ) : (
              <ul className={styles.movieList}>
                {filteredMovies.map((movie) => (
                  <li key={movie.id}>
                    <label className={styles.movieOption}>
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(
                          movie.id
                        )}
                        onChange={() =>
                          toggleMovie(movie.id)
                        }
                        disabled={saving}
                      />

                      <span className={styles.movieInfo}>
                        <strong>{movie.title}</strong>
                        <small>{movie.year}</small>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </DialogContent>

        <DialogActions className={styles.actions}>
          <Button
            type="button"
            onClick={onClose}
            disabled={saving}
            className={styles.cancelButton}
          >
            Скасувати
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={saving}
            className={styles.saveButton}
          >
            {saving ? "Збереження..." : "Зберегти"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
