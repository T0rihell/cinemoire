
"use client";

import { useEffect, useState } from "react";
import { Button } from "@mui/material";

import Header from "@/components/Header/Header";

import CollectionCard from
  "@/components/CollectionCard/CollectionCard";

import CollectionDialog from
  "@/components/CollectionDialog/CollectionDialog";

import {
  useAppDispatch,
  useAppSelector,
} from "@/lib/hooks";

import {
  setCollections,
  addCollection,
  updateCollection,
  deleteCollection,
} from "@/lib/features/collections/collectionsSlice";

import type { Movie } from "@/types/movie";

import type {
  Collection,
  CollectionInput,
} from "@/types/collection";

import styles from "./collections.module.css";

type CollectionsResponse = {
  collections?: Collection[];
  error?: string;
};

type MoviesResponse = {
  movies?: Movie[];
  error?: string;
};

type CollectionResponse = {
  collection?: Collection;
  error?: string;
};

export default function CollectionsPage() {
  const dispatch = useAppDispatch();

  const collections = useAppSelector(
    (state) => state.collections.items
  );

  const [availableMovies, setAvailableMovies] =
    useState<Movie[]>([]);

  const [search, setSearch] = useState("");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [editingCollection, setEditingCollection] =
    useState<Collection | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");

  // Завантаження колекцій та фільмів із SQLite
  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      setLoading(true);
      setLoadError("");

      try {
        const [collectionsResponse, moviesResponse] =
          await Promise.all([
            fetch("/api/collections", {
              signal: controller.signal,
              cache: "no-store",
            }),

            fetch("/api/movies", {
              signal: controller.signal,
              cache: "no-store",
            }),
          ]);

        if (
          !collectionsResponse.ok ||
          !moviesResponse.ok
        ) {
          throw new Error(
            "Не вдалося завантажити дані."
          );
        }

        const collectionsData:
          CollectionsResponse =
          await collectionsResponse.json();

        const moviesData:
          MoviesResponse =
          await moviesResponse.json();

        if (
          !Array.isArray(collectionsData.collections) ||
          !Array.isArray(moviesData.movies)
        ) {
          throw new Error(
            "Сервер повернув некоректні дані."
          );
        }

        if (!controller.signal.aborted) {
          dispatch(
            setCollections(collectionsData.collections)
          );

          setAvailableMovies(moviesData.movies);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Помилка завантаження."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadData();

    return () => controller.abort();
  }, [dispatch]);

  // Фільтрація колекцій
  const filteredCollections = collections.filter(
    (collection) => {
      const query = search.trim().toLowerCase();

      return (
        collection.name.toLowerCase().includes(query) ||
        collection.description
          .toLowerCase()
          .includes(query) ||
        collection.movies.some((movie) =>
          movie.title.toLowerCase().includes(query)
        )
      );
    }
  );

  function openAdd() {
    setEditingCollection(null);
    setActionError("");
    setDialogOpen(true);
  }

  function openEdit(collection: Collection) {
    setEditingCollection(collection);
    setActionError("");
    setDialogOpen(true);
  }

  function closeDialog() {
    setDialogOpen(false);
    setEditingCollection(null);
  }

  // Створення або редагування через API
  async function handleSave(input: CollectionInput) {
    const isEditing = editingCollection !== null;

    const url = isEditing
      ? `/api/collections/${editingCollection.id}`
      : "/api/collections";

    const response = await fetch(url, {
      method: isEditing ? "PATCH" : "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(input),
    });

    const data: CollectionResponse =
      await response.json();

    if (!response.ok || !data.collection) {
      throw new Error(
        data.error || "Не вдалося зберегти колекцію."
      );
    }

    if (isEditing) {
      dispatch(updateCollection(data.collection));
    } else {
      dispatch(addCollection(data.collection));
    }

    setActionError("");
    closeDialog();
  }

  // Видалення колекції
  async function handleDelete(collection: Collection) {
    const confirmed = window.confirm(
      `Видалити колекцію «${collection.name}»?`
    );

    if (!confirmed) return;

    setActionError("");

    try {
      const response = await fetch(
        `/api/collections/${collection.id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        const data: { error?: string } =
          await response.json();

        throw new Error(
          data.error || "Не вдалося видалити колекцію."
        );
      }

      dispatch(deleteCollection(collection.id));
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Помилка видалення."
      );
    }
  }

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.main}>
        <div className={styles.headingRow}>
          <div>
            <h1 className={styles.title}>
              Мої колекції
            </h1>

            <p className={styles.intro}>
              Створюй власні кінопідбірки та
              зберігай улюблені історії.
            </p>
          </div>

          <Button
            variant="contained"
            className={styles.addButton}
            onClick={openAdd}
            disabled={loading || Boolean(loadError)}
          >
            + Нова колекція
          </Button>
        </div>

        <div className={styles.searchArea}>
          <label htmlFor="collection-search">
            Пошук колекцій
          </label>

          <input
            id="collection-search"
            type="search"
            className={styles.searchInput}
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Назва, опис або фільм..."
          />
        </div>

        {actionError && (
          <p className={styles.error} role="alert">
            {actionError}
          </p>
        )}

        {loading ? (
          <p className={styles.loading}>
            Завантаження колекцій...
          </p>
        ) : loadError ? (
          <p className={styles.error} role="alert">
            {loadError}
          </p>
        ) : (
          <>
            <p className={styles.count}>
              Знайдено колекцій:{" "}
              {filteredCollections.length}
            </p>

            {filteredCollections.length === 0 ? (
              <div className={styles.empty}>
                <span className={styles.emptyIcon}>
                  🎞️
                </span>

                <h2>
                  {collections.length === 0
                    ? "Поки немає колекцій"
                    : "Нічого не знайдено"}
                </h2>

                <p>
                  {collections.length === 0
                    ? "Створи свою першу тематичну кінопідбірку."
                    : "Спробуй змінити пошуковий запит."}
                </p>
              </div>
            ) : (
              <div className={styles.grid}>
                {filteredCollections.map(
                  (collection) => (
                    <CollectionCard
                      key={collection.id}
                      collection={collection}
                      onEdit={openEdit}
                      onDelete={handleDelete}
                    />
                  )
                )}
              </div>
            )}
          </>
        )}

        {dialogOpen && (
          <CollectionDialog
            key={editingCollection?.id ?? "new"}
            collection={editingCollection}
            availableMovies={availableMovies}
            onClose={closeDialog}
            onSave={handleSave}
          />
        )}
      </main>
    </div>
  );
}
