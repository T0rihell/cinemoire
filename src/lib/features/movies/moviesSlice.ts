
import {
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { Movie } from "@/types/movie";

interface MoviesState {
  items: Movie[];
}

const initialState: MoviesState = {
  items: [],
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,

  reducers: {
    setMovies: (
      state,
      action: PayloadAction<Movie[]>
    ) => {
      state.items = action.payload;
    },

    addMovie: (
      state,
      action: PayloadAction<Movie>
    ) => {
      state.items.unshift(action.payload);
    },

    updateMovie: (
      state,
      action: PayloadAction<Movie>
    ) => {
      const index = state.items.findIndex(
        movie => movie.id === action.payload.id
      );

      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },

    deleteMovie: (
      state,
      action: PayloadAction<string>
    ) => {
      state.items = state.items.filter(
        movie => movie.id !== action.payload
      );
    },
  },
});

export const {
  setMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} = moviesSlice.actions;

export default moviesSlice.reducer;
