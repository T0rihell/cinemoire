
import type { Collection } from "@/types/collection";

export const collectionInclude = {
  movies: {
    include: {
      movie: {
        select: {
          id: true,
          title: true,
          year: true,
          poster: true,
        },
      },
    },
  },
} as const;

type CollectionRecord = {
  id: string;
  name: string;
  description: string;
  createdAt: Date;

  movies: {
    movie: {
      id: string;
      title: string;
      year: number;
      poster: string;
    };
  }[];
};

export function toCollection(
  record: CollectionRecord
): Collection {
  return {
    id: record.id,
    name: record.name,
    description: record.description,
    createdAt: record.createdAt.toISOString(),

    movies: record.movies
      .map((item) => item.movie)
      .sort((a, b) =>
        a.title.localeCompare(b.title)
      ),
  };
}
