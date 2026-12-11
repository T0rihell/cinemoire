
"use client";

import styles from "./MovieFilters.module.css";

export type MovieFilter =
  | "all"
  | "watched"
  | "favorites";

type Props = {
  search: string;
  filter: MovieFilter;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: MovieFilter) => void;
};

export default function MovieFilters({
  search,
  filter,
  onSearchChange,
  onFilterChange,
}: Props) {
  return (
    <div className={styles.filters}>
      <div className={styles.searchArea}>
        <label
          htmlFor="movie-search"
          className={styles.label}
        >
          Пошук фільмів
        </label>

        <input
          id="movie-search"
          className={styles.searchInput}
          placeholder="Назва або жанр..."
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
        />
      </div>

      <div className={styles.filterArea}>
        <label
          htmlFor="movie-filter"
          className={styles.label}
        >
          Показувати
        </label>

        <select
          id="movie-filter"
          className={styles.select}
          value={filter}
          onChange={(event) =>
            onFilterChange(
              event.target.value as MovieFilter
            )
          }
        >
          <option value="all">Усі фільми</option>
          <option value="watched">Переглянуті</option>
          <option value="favorites">Улюблені</option>
        </select>
      </div>
    </div>
  );
}
