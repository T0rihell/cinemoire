
import type { Movie } from "@/types/movie";

export interface MovieNightOptions {
  timeLimit: number;
  breakMinutes: number;
  maxMovies: number;
  genre: string;
  minRating: number;
  onlyUnwatched: boolean;
  startTime: string;
  collectionId: string;
}

export interface PlannedMovie {
  movie: Movie;
  startTime: string;
  endTime: string;
  matchScore: number;
  reasons: string[];
}

export interface MovieNightPlan {
  items: PlannedMovie[];
  movieMinutes: number;
  breakMinutes: number;
  usedMinutes: number;
  freeMinutes: number;
  averageMatch: number;
  consideredMovies: number;
}
