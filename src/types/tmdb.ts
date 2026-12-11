
export interface TmdbSearchResult {
  id: number;
  title: string;
  year: number | null;
  poster: string;
  overview: string;
}

export interface TmdbMovieDetails
  extends TmdbSearchResult {
  genres: string[];
  duration: number | null;
}
