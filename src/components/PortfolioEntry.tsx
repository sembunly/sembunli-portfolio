"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import SplashScreen from "./SplashScreen";

export function PortfolioEntry({ children }: { children: ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);
  const finishSplash = useCallback(() => setShowSplash(false), []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (process.env.NODE_ENV !== "production") {
      const clearDevelopmentCache = async () => {
        const workerUrl = new URL("/sw.js", window.location.origin).href;
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(
          registrations
            .filter((registration) =>
              [
                registration.active,
                registration.waiting,
                registration.installing,
              ].some((worker) => worker?.scriptURL === workerUrl),
            )
            .map((registration) => registration.unregister()),
        );

        if ("caches" in window) {
          const cacheNames = await caches.keys();
          await Promise.all(
            cacheNames
              .filter((name) => name.startsWith("sembunly-portfolio-"))
              .map((name) => caches.delete(name)),
          );
        }

        // Release an existing worker so this preview loads the current CSS and JS.
        if (navigator.serviceWorker.controller?.scriptURL === workerUrl) {
          window.location.reload();
        }
      };

      void clearDevelopmentCache().catch(() => undefined);
      return;
    }

    const register = () =>
      void navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  return (
    <>
      <div
        className={`portfolio-entry ${showSplash ? "portfolio-entry--loading" : "portfolio-entry--revealed"}`}
      >
        {children}
      </div>
      {showSplash && <SplashScreen onFinish={finishSplash} />}
    </>
  );
}
