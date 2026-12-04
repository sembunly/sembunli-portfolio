"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import SplashScreen from "./SplashScreen";

export function PortfolioEntry({ children }: { children: ReactNode }) {
  const [showSplash, setShowSplash] = useState(true);
  const finishSplash = useCallback(() => setShowSplash(false), []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const register = () => void navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    window.addEventListener("load", register);
    return () => window.removeEventListener("load", register);
  }, []);

  return (
    <>
      <div className={`portfolio-entry ${showSplash ? "portfolio-entry--loading" : "portfolio-entry--revealed"}`}>
        {children}
      </div>
      {showSplash && <SplashScreen onFinish={finishSplash} />}
    </>
  );
}
