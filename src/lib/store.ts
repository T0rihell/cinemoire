
import { configureStore } from "@reduxjs/toolkit";

import moviesReducer from
  "./features/movies/moviesSlice";

import collectionsReducer from
  "./features/collections/collectionsSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      movies: moviesReducer,
      collections: collectionsReducer,
    },
  });

export type AppStore = ReturnType<typeof makeStore>;

export type RootState =
  ReturnType<AppStore["getState"]>;

export type AppDispatch = AppStore["dispatch"];
