import type { Metadata } from "next";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Resume | Sem Bunly",
  description: "View and download Sem Bunly's Backend Developer resume.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1>SEM BUNLY</h1>
          <p>Backend Developer Resume View</p>
        </div>
        <a href="/Sem_Bunly_Backend_Resume.pdf" download>
          View full PDF
        </a>
      </header>
      <div className={styles.viewer}>
        <iframe src="/Sem_Bunly_Backend_Resume.pdf#view=FitH" title="Sem Bunly Backend Dev Resume" />
      </div>
    </main>
  );
}
