
import styles from "./HeroIllustration.module.css";

export default function HeroIllustration() {
  return (
    <div
      className={styles.wrapper}
      aria-hidden="true"
    >
      {/* Декоративне світіння */}
      <div className={styles.glow} />

      {/* Декоративна кінокотушка */}
      <div className={styles.filmReel}>
        <div className={styles.reelCenter} />
      </div>

      {/* Кінострічка */}
      <div className={styles.filmStrip}>
        {/* Перфорація ліворуч */}
        <div className={styles.holes}>
          {Array.from({ length: 9 }).map(
            (_, index) => (
              <span key={`left-${index}`} />
            )
          )}
        </div>

        {/* Кадри кінострічки */}
        <div className={styles.frames}>
          <div
            className={`${styles.frame} ${styles.frameOne}`}
          >
            <span className={styles.frameDecoration}>
              ✦
            </span>

            <div className={styles.frameContent}>
              <span className={styles.frameNumber}>
                FRAME 01
              </span>

              <span className={styles.frameTitle}>
                CINÉMOIRE
              </span>

              <span className={styles.frameSubtitle}>
                Every movie has a story
              </span>
            </div>
          </div>

          <div
            className={`${styles.frame} ${styles.frameTwo}`}
          >
            <div className={styles.frameContent}>
              <span className={styles.frameNumber}>
                FRAME 02
              </span>

              <span className={styles.frameTitle}>
                MY COLLECTION
              </span>

              <span className={styles.frameSubtitle}>
                Stories worth keeping
              </span>
            </div>
          </div>

          <div
            className={`${styles.frame} ${styles.frameThree}`}
          >
            <span className={styles.frameStars}>
              ✦ ✧ ✦
            </span>

            <div className={styles.frameContent}>
              <span className={styles.frameNumber}>
                FRAME 03
              </span>

              <span className={styles.frameTitle}>
                MOVIE NIGHT
              </span>

              <span className={styles.frameSubtitle}>
                Make every night cinematic
              </span>
            </div>
          </div>
        </div>

        {/* Перфорація праворуч */}
        <div className={styles.holes}>
          {Array.from({ length: 9 }).map(
            (_, index) => (
              <span key={`right-${index}`} />
            )
          )}
        </div>
      </div>

      {/* Декоративні зірочки */}
      <span className={styles.sparkleOne}>
        ✦
      </span>

      <span className={styles.sparkleTwo}>
        ✧
      </span>

      <span className={styles.sparkleThree}>
        ✦
      </span>
    </div>
  );
}
