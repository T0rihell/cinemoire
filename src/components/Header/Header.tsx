
import Link from "next/link";
import MovieIcon from "@mui/icons-material/Movie";

import AuthMenu from "@/components/Auth/AuthMenu";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <MovieIcon fontSize="medium" />
        <span>Cinémoire</span>
      </Link>

      <nav
        className={styles.nav}
        aria-label="Основна навігація"
      >
        <Link href="/">Головна</Link>
        <Link href="/movies">Фільмотека</Link>
        <Link href="/collections">Колекції</Link>
        <Link href="/movie-night">Мій кіновечір</Link>
        <Link href="/about">Про застосунок</Link>
      </nav>

      <AuthMenu />
    </header>
  );
}
