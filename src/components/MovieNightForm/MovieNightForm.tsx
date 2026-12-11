
"use client";

import type { FormEvent } from "react";
import type { Collection } from "@/types/collection";

import type {
  MovieNightOptions,
} from "@/types/movie-night";

import {
  formatDuration,
} from "@/lib/movie-night/planner";

import styles from "./MovieNightForm.module.css";

type Props = {
  options: MovieNightOptions;
  collections: Collection[];
  genres: string[];
  moviesCount: number;
  onChange: (options: MovieNightOptions) => void;
  onGenerate: () => void;
  disabled?: boolean;
};

export default function MovieNightForm({
  options,
  collections,
  genres,
  moviesCount,
  onChange,
  onGenerate,
  disabled = false,
}: Props) {
  function update<K extends keyof MovieNightOptions>(
    field: K,
    value: MovieNightOptions[K]
  ) {
    onChange({
      ...options,
      [field]: value,
    });
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    onGenerate();
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
    >
      <div className={styles.header}>
        <h2>Налаштуй свій кіновечір</h2>
        <p>
          Обери умови, а Cinémoire підбере
          фільми та складе розклад.
        </p>
      </div>

      <div className={styles.field}>
        <label htmlFor="night-source">
          Звідки обирати фільми?
        </label>

        <select
          id="night-source"
          className={styles.select}
          value={options.collectionId}
          disabled={disabled}
          onChange={(event) =>
            onChange({
              ...options,
              collectionId: event.target.value,
              genre: "",
            })
          }
        >
          <option value="">
            Уся фільмотека
          </option>

          {collections.map((collection) => (
            <option
              key={collection.id}
              value={collection.id}
            >
              {collection.name}
            </option>
          ))}
        </select>

        <small>
          Доступно фільмів: {moviesCount}
        </small>
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor="night-duration">
            Доступний час
          </label>

          <strong>
            {formatDuration(options.timeLimit)}
          </strong>
        </div>

        <input
          id="night-duration"
          type="range"
          min={60}
          max={480}
          step={15}
          value={options.timeLimit}
          disabled={disabled}
          className={styles.range}
          onChange={(event) =>
            update(
              "timeLimit",
              Number(event.target.value)
            )
          }
        />

        <div className={styles.rangeLabels}>
          <span>1 година</span>
          <span>8 годин</span>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="night-genre">
          Бажаний жанр
        </label>

        <select
          id="night-genre"
          className={styles.select}
          value={options.genre}
          disabled={disabled}
          onChange={(event) =>
            update("genre", event.target.value)
          }
        >
          <option value="">Усі жанри</option>

          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor="night-rating">
            Мінімальна особиста оцінка
          </label>

          <strong>{options.minRating}/10</strong>
        </div>

        <input
          id="night-rating"
          type="range"
          min={0}
          max={10}
          step={1}
          value={options.minRating}
          disabled={disabled}
          className={styles.range}
          onChange={(event) =>
            update(
              "minRating",
              Number(event.target.value)
            )
          }
        />

        <small>
          Фільми без оцінки також можуть
          потрапити до добірки.
        </small>
      </div>

      <label className={styles.checkboxRow}>
        <input
          type="checkbox"
          checked={options.onlyUnwatched}
          disabled={disabled}
          onChange={(event) =>
            update(
              "onlyUnwatched",
              event.target.checked
            )
          }
        />

        <span>
          Підбирати тільки непереглянуті фільми
        </span>
      </label>

      <div className={styles.twoColumns}>
        <div className={styles.field}>
          <label htmlFor="night-max-movies">
            Кількість фільмів
          </label>

          <select
            id="night-max-movies"
            className={styles.select}
            value={options.maxMovies}
            disabled={disabled}
            onChange={(event) =>
              update(
                "maxMovies",
                Number(event.target.value)
              )
            }
          >
            <option value={1}>До 1</option>
            <option value={2}>До 2</option>
            <option value={3}>До 3</option>
            <option value={4}>До 4</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="night-break">
            Перерва
          </label>

          <select
            id="night-break"
            className={styles.select}
            value={options.breakMinutes}
            disabled={disabled}
            onChange={(event) =>
              update(
                "breakMinutes",
                Number(event.target.value)
              )
            }
          >
            <option value={0}>Без перерв</option>
            <option value={10}>10 хв</option>
            <option value={15}>15 хв</option>
            <option value={20}>20 хв</option>
            <option value={30}>30 хв</option>
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="night-start">
          Початок кіновечора
        </label>

        <input
          id="night-start"
          type="time"
          className={styles.timeInput}
          value={options.startTime}
          disabled={disabled}
          onChange={(event) =>
            update("startTime", event.target.value)
          }
        />
      </div>

      <button
        type="submit"
        className={styles.generateButton}
        disabled={disabled || moviesCount === 0}
      >
        ✨ Сформувати кіновечір
      </button>
    </form>
  );
}
