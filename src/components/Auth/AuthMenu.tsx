
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import styles from "./AuthMenu.module.css";

type User = {
  id: string;
  name: string;
  email: string;
};

export default function AuthMenu() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (response.ok) {
          const data: { user: User } =
            await response.json();

          if (!controller.signal.aborted) {
            setUser(data.user);
          }
        }
      } catch {
        // Неавторизований відвідувач
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadUser();
    return () => controller.abort();
  }, []);

  async function logout() {
    if (loggingOut) return;
    setLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Не вдалося вийти.");
      }

      // Повний перехід очищає Redux.
      window.location.assign("/login");
    } catch {
      setLoggingOut(false);
      window.alert("Помилка виходу з облікового запису.");
    }
  }

  if (loading) return null;

  if (!user) {
    return (
      <Link href="/login" className={styles.loginLink}>
        Увійти
      </Link>
    );
  }

  return (
    <div className={styles.menu}>
      <span className={styles.userName}>
        {user.name}
      </span>

      <button
        type="button"
        className={styles.logoutButton}
        onClick={() => void logout()}
        disabled={loggingOut}
      >
        {loggingOut ? "Вихід..." : "Вийти"}
      </button>
    </div>
  );
}
