"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./docs.module.css";

export function DocsLoadingDialog({
  title,
  message = "Please wait…",
}: {
  title: string;
  message?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <div className={styles.loadingOverlay} role="status" aria-live="polite">
      <div className={styles.loadingPopup}>
        <span className={styles.loadingSpinner} aria-hidden="true" />
        <div className={styles.loadingPopupCopy}>
          <strong>{title}</strong>
          <span>{message}</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
