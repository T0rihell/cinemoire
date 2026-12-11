
import styles from "./HeroChip.module.css";

export default function HeroChip() {
  return (
    <span className={styles.chip}>
      <span
        className={styles.icon}
        aria-hidden="true"
      >
        ✦
      </span>

      Твій особистий кінопростір
    </span>
  );
}
