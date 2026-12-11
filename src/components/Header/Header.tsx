"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import MovieIcon from "@mui/icons-material/Movie";

import AuthMenu from "@/components/Auth/AuthMenu";

import styles from "./Header.module.css";

const navigation = [
  { href: "/", label: "Головна" },
  { href: "/movies", label: "Фільмотека" },
  { href: "/collections", label: "Колекції" },
  { href: "/movie-night", label: "Мій кіновечір" },
  { href: "/about", label: "Про застосунок" },
];

export default function Header() {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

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
        {navigation.map((item) => {
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                active
                  ? styles.activeLink
                  : undefined
              }
              aria-current={
                active ? "page" : undefined
              }
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <AuthMenu />
    </header>
  );
}
