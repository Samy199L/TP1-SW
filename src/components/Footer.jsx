import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        &copy; {new Date().getFullYear()} CapKing Pedal Restoration · Samuel Lortie
      </p>
    </footer>
  );
}