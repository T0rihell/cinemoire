
export interface Movie {
  id: string;
  title: string;
  year: number;
  poster: string;
  genres: string[];
  duration: number;
  rating: number | null;
  watched: boolean;
  favorite: boolean;
  tmdbId?: number;
  overview?: string;
}
