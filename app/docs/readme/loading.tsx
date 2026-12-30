import styles from "./docs.module.css";

export default function DocsLoading() {
  return <main className={styles.page}><div className={styles.loading} role="status">Loading repository documentation…</div></main>;
}
