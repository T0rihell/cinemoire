
import {
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { Collection } from "@/types/collection";

interface CollectionsState {
  items: Collection[];
}

const initialState: CollectionsState = {
  items: [],
};

const collectionsSlice = createSlice({
  name: "collections",
  initialState,

  reducers: {
    setCollections: (
      state,
      action: PayloadAction<Collection[]>
    ) => {
      state.items = action.payload;
    },

    addCollection: (
      state,
      action: PayloadAction<Collection>
    ) => {
      state.items.unshift(action.payload);
    },

    updateCollection: (
      state,
      action: PayloadAction<Collection>
    ) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },

    deleteCollection: (
      state,
      action: PayloadAction<string>
    ) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const {
  setCollections,
  addCollection,
  updateCollection,
  deleteCollection,
} = collectionsSlice.actions;

export default collectionsSlice.reducer;
