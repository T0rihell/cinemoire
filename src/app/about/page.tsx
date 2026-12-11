
import Link from "next/link";

import MovieOutlinedIcon from "@mui/icons-material/MovieOutlined";
import CollectionsBookmarkOutlinedIcon from "@mui/icons-material/CollectionsBookmarkOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";

import Header from "@/components/Header/Header";

import styles from "./about.module.css";

const technologies = [
  {
    name: "Next.js",
    description: "Маршрутизація та серверна частина",
  },
  {
    name: "TypeScript",
    description: "Типізована логіка застосунку",
  },
  {
    name: "Redux Toolkit",
    description: "Керування станом",
  },
  {
    name: "Material UI",
    description: "Компоненти інтерфейсу",
  },
  {
    name: "CSS Modules",
    description: "Модульні стилі",
  },
  {
    name: "Prisma + SQLite",
    description: "Постійне зберігання даних",
  },
  {
    name: "TMDB API",
    description: "Інформація про фільми",
  },
];

const steps = [
  {
    number: "01",
    title: "Створи обліковий запис",
    description:
      "Зареєструйся, щоб отримати доступ до власного кінопростору.",
  },
  {
    number: "02",
    title: "Наповни фільмотеку",
    description:
      "Знаходь фільми через TMDB, оцінюй їх та відстежуй перегляди.",
  },
  {
    number: "03",
    title: "Створюй колекції",
    description:
      "Об'єднуй фільми у тематичні добірки за власними вподобаннями.",
  },
  {
    number: "04",
    title: "Плануй кіновечір",
    description:
      "Задай доступний час і критерії, а Cinémoire складе розклад перегляду.",
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <Header />

      <main>
        {/* Головний блок */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}>
              DISCOVER CINÉMOIRE
            </span>

            <h1 className={styles.heroTitle}>
              Кіно, яке
              <br />
              <span>залишається з тобою.</span>
            </h1>

            <p className={styles.heroDescription}>
              Cinémoire — персональний кінопростір,
              у якому можна зберігати улюблені
              фільми, створювати тематичні колекції
              та планувати ідеальні кіновечори.
            </p>

            <p className={styles.heroSubtext}>
              Кожен фільм — це історія.
              Ми допомагаємо зберегти твої.
            </p>

            <div className={styles.heroActions}>
              <Link
                href="/movies"
                className={styles.primaryButton}
              >
                Моя фільмотека
                <ArrowForwardOutlinedIcon
                  fontSize="small"
                />
              </Link>

              <Link
                href="/movie-night"
                className={styles.secondaryButton}
              >
                Створити кіновечір
              </Link>
            </div>
          </div>

          {/* Декоративна композиція */}
          <div
            className={styles.heroArt}
            aria-hidden="true"
          >
            <div className={styles.artGlow} />

            <div className={styles.artMain}>
              <span className={styles.artLabel}>
                THE CINÉMOIRE EXPERIENCE
              </span>

              <MovieOutlinedIcon
                className={styles.artIcon}
              />

              <span className={styles.artTitle}>
                YOUR MOVIE
                <br />
                STORY
              </span>

              <span className={styles.artBottom}>
                A COLLECTION OF MOMENTS
              </span>
            </div>

            <div className={styles.artTicket}>
              <span>CINÉMOIRE</span>
              <strong>ADMIT ONE</strong>
              <small>EVERY STORY MATTERS</small>
            </div>

            <span className={styles.artSparkle}>
              ✦
            </span>
          </div>
        </section>

        {/* Можливості */}
        <section className={styles.featuresSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>
              WHAT YOU CAN DO
            </span>

            <h2>Твій кінематографічний світ</h2>

            <p>
              Усе необхідне для організації
              персональної колекції фільмів.
            </p>
          </div>

          <div className={styles.featuresGrid}>
            <Link
              href="/movies"
              className={styles.featureCard}
            >
              <div className={styles.featureIcon}>
                <MovieOutlinedIcon />
              </div>

              <span className={styles.featureNumber}>
                01 / MOVIES
              </span>

              <h3>Персональна фільмотека</h3>

              <p>
                Знаходь фільми, зберігай постери
                та інформацію про них, виставляй
                оцінки й позначай переглянуті стрічки.
              </p>

              <span className={styles.featureLink}>
                Перейти до фільмотеки →
              </span>
            </Link>

            <Link
              href="/collections"
              className={styles.featureCard}
            >
              <div className={styles.featureIcon}>
                <CollectionsBookmarkOutlinedIcon />
              </div>

              <span className={styles.featureNumber}>
                02 / COLLECTIONS
              </span>

              <h3>Тематичні колекції</h3>

              <p>
                Створюй власні добірки, додавай
                фільми до кількох колекцій та
                керуй їхнім вмістом.
              </p>

              <span className={styles.featureLink}>
                Переглянути колекції →
              </span>
            </Link>

            <Link
              href="/movie-night"
              className={styles.featureCard}
            >
              <div className={styles.featureIcon}>
                <AutoAwesomeOutlinedIcon />
              </div>

              <span className={styles.featureNumber}>
                03 / MOVIE NIGHT
              </span>

              <h3>Розумний кіновечір</h3>

              <p>
                Обирай жанр, час, кількість
                фільмів і перерви. Алгоритм
                сформує оптимізований розклад.
              </p>

              <span className={styles.featureLink}>
                Сформувати кіновечір →
              </span>
            </Link>
          </div>
        </section>

        {/* Як користуватися */}
        <section className={styles.stepsSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>
              HOW IT WORKS
            </span>

            <h2>Від першого фільму до кіновечора</h2>

            <p>
              Чотири прості кроки до власної
              кінематографічної колекції.
            </p>
          </div>

          <div className={styles.stepsGrid}>
            {steps.map((step) => (
              <article
                key={step.number}
                className={styles.stepCard}
              >
                <span className={styles.stepNumber}>
                  {step.number}
                </span>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Технології */}
        <section className={styles.techSection}>
          <div className={styles.techIntro}>
            <span className={styles.eyebrow}>
              BEHIND THE SCENES
            </span>

            <h2>Технології, які стоять за Cinémoire</h2>

            <p>
              Застосунок розроблено в межах
              курсової роботи з Web Development.
              Він поєднує клієнтський інтерфейс,
              власний серверний API та
              реляційну базу даних.
            </p>

            <div className={styles.securityNote}>
              <LockOutlinedIcon />

              <span>
                Авторизація та перевірка власника
                забезпечують розмежування доступу
                до персональних записів.
              </span>
            </div>
          </div>

          <div className={styles.techList}>
            {technologies.map((technology) => (
              <div
                key={technology.name}
                className={styles.techItem}
              >
                <span className={styles.techDot} />

                <div>
                  <strong>{technology.name}</strong>
                  <small>{technology.description}</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TMDB */}
        <section className={styles.creditsSection}>
          <div className={styles.creditsContent}>
            <span className={styles.eyebrow}>
              DATA & CREDITS
            </span>

            <h2>Інформація про фільми</h2>

            <p>
              Для пошуку фільмів та отримання
              назв, описів, жанрів, дат виходу,
              тривалості й постерів Cinémoire
              використовує The Movie Database
              (TMDB) API.
            </p>

            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.tmdbLink}
            >
              Перейти на сайт TMDB
              <OpenInNewOutlinedIcon fontSize="small" />
            </a>

            <p className={styles.tmdbNotice}>
              This product uses the TMDB API but
              is not endorsed or certified by TMDB.
            </p>
          </div>

          <div className={styles.creditsVisual}>
            <span className={styles.creditsCaption}>
              MOVIE DATA PROVIDED BY
            </span>

            <span className={styles.creditsName}>
              TMDB
            </span>

            <span className={styles.creditsSubtitle}>
              THE MOVIE DATABASE
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
