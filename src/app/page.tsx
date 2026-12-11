
import Link from "next/link";

import Header from "@/components/Header/Header";
import HeroChip from "@/components/HeroChip/HeroChip";
import HeroIllustration from "@/components/HeroIllustration/HeroIllustration";

import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />

      <main>
        <section className={styles.hero}>
          {/* Ліва колонка: текст і кнопка */}
          <div className={styles.heroContent}>
            <HeroChip />

            <h1 className={styles.title}>
              Твоя історія.
              <br />
              <span>Твоє кіно.</span>
            </h1>

            <p className={styles.description}>
              Зберігай улюблені фільми, керуй
              персональною колекцією та створюй
              кінопідбірки для будь-якого настрою.
            </p>

            <div className={styles.heroActions}>
              <Link
                href="/movies"
                className={styles.primaryLink}
              >
                Перейти до фільмотеки
              </Link>

              <Link
                href="/movie-night"
                className={styles.secondaryLink}
              >
                Мій кіновечір
              </Link>
            </div>
          </div>

          {/* Права колонка: декоративна кінострічка */}
          <div className={styles.heroVisual}>
            <HeroIllustration />
          </div>
        </section>

        <section className={styles.features}>
          <div className={styles.featuresHeading}>
            <span className={styles.eyebrow}>
              DISCOVER CINÉMOIRE
            </span>

            <h2>
              Усе улюблене — в одному місці
            </h2>

            <p>
              Створи власний кінематографічний
              світ, де кожен фільм має свою історію.
            </p>
          </div>

          <div className={styles.featureGrid}>
            <Link
              href="/movies"
              className={styles.featureCard}
            >
              <span className={styles.featureIcon}>
                🎬
              </span>

              <h3>Моя фільмотека</h3>

              <p>
                Зберігай фільми, став оцінки
                та відстежуй переглянуте.
              </p>

              <span className={styles.featureLink}>
                Переглянути фільми
              </span>
            </Link>

            <Link
              href="/collections"
              className={styles.featureCard}
            >
              <span className={styles.featureIcon}>
                💗
              </span>

              <h3>Персональні колекції</h3>

              <p>
                Об'єднуй улюблені стрічки
                у власні тематичні добірки.
              </p>

              <span className={styles.featureLink}>
                Мої колекції
              </span>
            </Link>

            <Link
              href="/movie-night"
              className={styles.featureCard}
            >
              <span className={styles.featureIcon}>
                🍿
              </span>

              <h3>Мій кіновечір</h3>

              <p>
                Довір підбір фільмів нашому
                алгоритму й насолоджуйся кіно.
              </p>

              <span className={styles.featureLink}>
                Створити кіновечір
              </span>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
