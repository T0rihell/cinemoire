
"use client";

import { Fragment, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type {
  MovieNightPlan,
  MovieNightOptions,
} from "@/types/movie-night";

import {
  formatDuration,
} from "@/lib/movie-night/planner";

import styles from "./MovieNightResults.module.css";

type Props = {
  plan: MovieNightPlan;
  options: MovieNightOptions;
  onSaveCollection: (name: string) => Promise<void>;
};

export default function MovieNightResults({
  plan,
  options,
  onSaveCollection,
}: Props) {
  const [name, setName] = useState(
    "Мій кіновечір"
  );

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (!name.trim() || saving || saved) {
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSaveCollection(name.trim());
      setSaved(true);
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
    <section className={styles.results}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>
            ГОТОВА ДОБІРКА
          </span>

          <h2>Твій ідеальний кіновечір</h2>

          <p>
            Знайдено оптимальну комбінацію
            серед {plan.consideredMovies} відповідних
            фільмів.
          </p>
        </div>

        <span className={styles.successIcon}>
          ✨
        </span>
      </div>

      <div className={styles.statistics}>
        <div className={styles.stat}>
          <strong>{plan.items.length}</strong>
          <span>Фільмів</span>
        </div>

        <div className={styles.stat}>
          <strong>
            {formatDuration(plan.usedMinutes)}
          </strong>
          <span>Загальний час</span>
        </div>

        <div className={styles.stat}>
          <strong>
            {plan.averageMatch}/100
          </strong>
          <span>Середня відповідність</span>
        </div>
      </div>

      <div className={styles.scheduleHeader}>
        <h3>Розклад перегляду</h3>

        <span>
          Початок о {options.startTime}
        </span>
      </div>

      <div className={styles.schedule}>
        {plan.items.map((item, index) => (
          <Fragment key={item.movie.id}>
            {index > 0 &&
              options.breakMinutes > 0 && (
                <div className={styles.break}>
                  <span>☕</span>
                  <p>
                    Перерва —{" "}
                    {options.breakMinutes} хв
                  </p>
                </div>
              )}

            <article className={styles.movie}>
              <div className={styles.moviePoster}>
                {item.movie.poster ? (
                  <Image
                    src={item.movie.poster}
                    alt={`Постер ${item.movie.title}`}
                    width={92}
                    height={138}
                    className={styles.posterImage}
                  />
                ) : (
                  <span>
                    {item.movie.title
                      .charAt(0)
                      .toUpperCase()}
                  </span>
                )}
              </div>

              <div className={styles.movieInfo}>
                <div className={styles.movieTime}>
                  {item.startTime} — {item.endTime}
                </div>

                <h4>{item.movie.title}</h4>

                <p className={styles.movieMeta}>
                  {item.movie.year} ·{" "}
                  {formatDuration(
                    item.movie.duration
                  )}
                </p>

                <p className={styles.movieGenres}>
                  {item.movie.genres.join(" · ") ||
                    "Жанр не вказано"}
                </p>

                <div className={styles.score}>
                  Відповідність:{" "}
                  <strong>{item.matchScore}/100</strong>
                </div>

                {item.reasons.length > 0 && (
                  <ul className={styles.reasons}>
                    {item.reasons.map((reason) => (
                      <li key={reason}>
                        {reason}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          </Fragment>
        ))}
      </div>

      <div className={styles.summary}>
        <h3>Підсумок кіновечора</h3>

        <div>
          <span>Час перегляду</span>
          <strong>
            {formatDuration(plan.movieMinutes)}
          </strong>
        </div>

        <div>
          <span>Час перерв</span>
          <strong>
            {formatDuration(plan.breakMinutes)}
          </strong>
        </div>

        <div>
          <span>Використано часу</span>
          <strong>
            {formatDuration(plan.usedMinutes)}
          </strong>
        </div>

        <div className={styles.freeTime}>
          <span>Залишилося</span>
          <strong>
            {formatDuration(plan.freeMinutes)}
          </strong>
        </div>
      </div>

      <p className={styles.disclaimer}>
        Відповідність — умовний бал за правилами
        Cinémoire, а не рейтинг TMDB чи прогноз
        твоєї майбутньої оцінки.
      </p>

      <div className={styles.saveSection}>
        <h3>Зберегти цю кінопідбірку</h3>

        <p>
          Додай сформований кіновечір до своїх
          колекцій, щоб не загубити вибрані фільми.
        </p>

        <div className={styles.saveRow}>
          <input
            type="text"
            value={name}
            maxLength={100}
            aria-label="Назва нової колекції"
            placeholder="Назва колекції"
            disabled={saving || saved}
            onChange={(event) =>
              setName(event.target.value)
            }
          />

          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={
              saving ||
              saved ||
              !name.trim()
            }
          >
            {saving
              ? "Збереження..."
              : saved
                ? "Збережено ✓"
                : "Зберегти"}
          </button>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {saved && (
          <p className={styles.saved}>
            Колекцію успішно створено!{" "}
            <Link href="/collections">
              Переглянути колекції
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
