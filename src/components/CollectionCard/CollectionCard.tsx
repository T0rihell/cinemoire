
"use client";

import Image from "next/image";

import {
  Button,
  Card,
  CardContent,
} from "@mui/material";

import type { Collection } from "@/types/collection";

import styles from "./CollectionCard.module.css";

type Props = {
  collection: Collection;
  onEdit: (collection: Collection) => void;
  onDelete: (collection: Collection) => void;
};

export default function CollectionCard({
  collection,
  onEdit,
  onDelete,
}: Props) {
  const posters = collection.movies.slice(0, 3);

  return (
    <Card
      component="article"
      elevation={0}
      className={styles.card}
    >
      <div className={styles.posterCollage}>
        {posters.length === 0 ? (
          <div className={styles.emptyPoster}>
            <span>🎬</span>
            <p>Твоя наступна кіноколекція</p>
          </div>
        ) : (
          posters.map((movie) => (
            <div
              key={movie.id}
              className={styles.posterItem}
            >
              {movie.poster ? (
                <Image
                  src={movie.poster}
                  alt={`Постер: ${movie.title}`}
                  width={150}
                  height={225}
                  className={styles.posterImage}
                />
              ) : (
                <span className={styles.posterLetter}>
                  {movie.title.charAt(0)}
                </span>
              )}
            </div>
          ))
        )}
      </div>

      <CardContent className={styles.content}>
        <h2 className={styles.title}>
          {collection.name}
        </h2>

        <p className={styles.count}>
          {collection.movies.length} фільмів
        </p>

        <p className={styles.description}>
          {collection.description ||
            "Для цієї колекції ще немає опису."}
        </p>

        {collection.movies.length > 0 && (
          <div className={styles.movieNames}>
            <strong>У колекції:</strong>

            <p>
              {collection.movies
                .map((movie) => movie.title)
                .join(", ")}
            </p>
          </div>
        )}
      </CardContent>

      <div className={styles.actions}>
        <Button
          onClick={() => onEdit(collection)}
          className={styles.editButton}
        >
          Редагувати
        </Button>

        <Button
          color="error"
          onClick={() => onDelete(collection)}
          className={styles.deleteButton}
        >
          Видалити
        </Button>
      </div>
    </Card>
  );
}
