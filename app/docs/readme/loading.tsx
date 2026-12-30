import styles from "./docs.module.css";
import { DocsLoadingDialog } from "./DocsLoadingDialog";

export default function DocsLoading() {
  return (
    <main className={styles.page} aria-busy="true" aria-label="Loading repository documentation">
      <h1 className={styles.pageTitle}>Project <strong>Repositories</strong></h1>
      <div className={styles.layout}>
        <aside className={`${styles.sidebar} ${styles.skeletonPanel}`} aria-hidden="true">
          <span className={`${styles.skeleton} ${styles.skeletonLabel}`} />
          <span className={`${styles.skeleton} ${styles.skeletonSearch}`} />
          <div className={styles.skeletonList}>
            {Array.from({ length: 7 }, (_, index) => (
              <div className={styles.skeletonRepo} key={index}>
                <span className={`${styles.skeleton} ${styles.skeletonRepoTitle}`} />
                <span className={`${styles.skeleton} ${styles.skeletonRepoDescription}`} />
              </div>
            ))}
          </div>
        </aside>
        <section className={`${styles.content} ${styles.skeletonContent}`} aria-hidden="true">
          <div className={styles.skeletonHeading}>
            <div>
              <span className={`${styles.skeleton} ${styles.skeletonEyebrow}`} />
              <span className={`${styles.skeleton} ${styles.skeletonTitle}`} />
              <span className={`${styles.skeleton} ${styles.skeletonDescription}`} />
            </div>
            <span className={`${styles.skeleton} ${styles.skeletonButton}`} />
          </div>
          <div className={styles.skeletonMarkdown}>
            <span className={`${styles.skeleton} ${styles.skeletonMarkdownTitle}`} />
            {Array.from({ length: 9 }, (_, index) => (
              <span className={`${styles.skeleton} ${styles.skeletonLine}`} key={index} />
            ))}
          </div>
        </section>
      </div>
      <DocsLoadingDialog title="Loading documentation" />
    </main>
  );
}
