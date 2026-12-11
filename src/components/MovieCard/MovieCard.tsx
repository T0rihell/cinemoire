
"use client";

import Image from "next/image";

import {
  Button,
  Card,
  CardContent,
} from "@mui/material";

import type { Movie } from "@/types/movie";
import styles from "./MovieCard.module.css";

type Props = {
  movie: Movie;
  onEdit: (movie: Movie) => void;
  onDelete: (movie: Movie) => void;
};

export default function MovieCard({
  movie,
  onEdit,
  onDelete,
}: Props) {
  return (
    <Card
      component="article"
      elevation={0}
      className={styles.card}
    >
      <div className={styles.poster}>
        {movie.poster ? (
          <Image
            src={movie.poster}
            alt={`Постер фільму ${movie.title}`}
            width={320}
            height={480}
            className={styles.posterImage}
          />
        ) : (
          <span aria-hidden="true">
            {movie.title.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      <CardContent className={styles.content}>
        <h2 className={styles.title}>
          {movie.title}
        </h2>

        <p className={styles.metadata}>
          {movie.year} · {movie.duration} хв
        </p>

        <p className={styles.genres}>
          {movie.genres.join(" · ") ||
            "Жанр не вказано"}
        </p>

        {movie.overview && (
          <p className={styles.overview}>
            {movie.overview}
          </p>
        )}

        <p className={styles.rating}>
          ★{" "}
          {movie.rating === null
            ? "Без оцінки"
            : `${movie.rating}/10`}
        </p>

        <p className={styles.status}>
          {movie.watched
            ? "Переглянуто"
            : "Ще не переглянуто"}

          {movie.favorite && " · ♥ Улюблене"}
        </p>
      </CardContent>

      <div className={styles.actions}>
        <Button
          className={styles.editButton}
          onClick={() => onEdit(movie)}
        >
          Редагувати
        </Button>

        <Button
          className={styles.deleteButton}
          color="error"
          onClick={() => onDelete(movie)}
        >
          Видалити
        </Button>
      </div>
    </Card>
  );
}
