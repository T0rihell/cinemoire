
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import styles from "./AuthForm.module.css";

type Props = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: Props) {
  const isRegister = mode === "register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    if (loading) return;

    if (isRegister && password !== confirmPassword) {
      setError("Паролі не збігаються.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        isRegister
          ? "/api/auth/register"
          : "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            isRegister
              ? { name, email, password }
              : { email, password }
          ),
        }
      );

      const data: { error?: string } =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Помилка авторизації."
        );
      }

      // Повне оновлення очищає старий стан Redux.
      window.location.assign("/movies");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Не вдалося виконати операцію."
      );
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.formCard}>
        <Link href="/" className={styles.brand}>
          🎬 Cinémoire
        </Link>

        <span className={styles.eyebrow}>
          YOUR PERSONAL CINEMA
        </span>

        <h1>
          {isRegister
            ? "Створи свій кінопростір"
            : "З поверненням!"}
        </h1>

        <p className={styles.intro}>
          {isRegister
            ? "Зберігай улюблені фільми та створюй власні історії переглядів."
            : "Увійди, щоб повернутися до своєї фільмотеки."}
        </p>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
        >
          {isRegister && (
            <div className={styles.field}>
              <label htmlFor="auth-name">
                Твоє ім'я
              </label>

              <input
                id="auth-name"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                minLength={2}
                maxLength={80}
                autoComplete="name"
                required
              />
            </div>
          )}

          <div className={styles.field}>
            <label htmlFor="auth-email">
              Електронна пошта
            </label>

            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              autoComplete="email"
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="auth-password">
              Пароль
            </label>

            <div className={styles.passwordRow}>
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                minLength={isRegister ? 12 : undefined}
                autoComplete={
                  isRegister
                    ? "new-password"
                    : "current-password"
                }
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className={styles.showButton}
                aria-label={
                  showPassword
                    ? "Приховати пароль"
                    : "Показати пароль"
                }
              >
                {showPassword ? "Сховати" : "Показати"}
              </button>
            </div>
          </div>

          {isRegister && (
            <div className={styles.field}>
              <label htmlFor="auth-confirm">
                Підтвердження пароля
              </label>

              <input
                id="auth-confirm"
                type="password"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                }
                autoComplete="new-password"
                required
              />
            </div>
          )}

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            {loading
              ? "Зачекай..."
              : isRegister
                ? "Зареєструватися"
                : "Увійти"}
          </button>
        </form>

        <p className={styles.switchPage}>
          {isRegister
            ? "Уже маєш обліковий запис?"
            : "Ще немає облікового запису?"}

          {" "}

          <Link
            href={isRegister ? "/login" : "/register"}
          >
            {isRegister
              ? "Увійти"
              : "Зареєструватися"}
          </Link>
        </p>
      </div>
    </div>
  );
}
