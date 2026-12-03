import styles from "./Content.module.scss";

export default function Content({ children }) {
  return (
    <main className={styles.content}>
      <section className={styles.intro}>
        <h1>Pédales d'effet remises à neuf</h1>
        <p>
          Chaque pédale est démontée, nettoyée et testée dans notre atelier.
        </p>
      </section>
      <div className={styles.grid}>{children}</div>
    </main>
  );
}