
import type { Movie } from "@/types/movie";

// Дані фільму, необхідні для картки колекції
export type CollectionMovie = Pick<
  Movie,
  "id" | "title" | "year" | "poster"
>;

// Дані готової колекції
export interface Collection {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  movies: CollectionMovie[];
}

// Дані, які користувач надсилає до API
export interface CollectionInput {
  name: string;
  description: string;
  movieIds: string[];
}
