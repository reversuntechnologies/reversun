"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./StartupPreloader.module.css";

export default function StartupPreloader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout> | undefined;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    try {
      const seen = sessionStorage.getItem("reversun_preloader_seen");
      if (seen) return;

      sessionStorage.setItem("reversun_preloader_seen", "1");
      showTimer = setTimeout(() => setVisible(true), 0);
      fadeTimer = setTimeout(() => setFading(true), 1250);
      hideTimer = setTimeout(() => setVisible(false), 1700);
    } catch {
      // Fallback if sessionStorage is unavailable
    }

    return () => {
      if (showTimer) clearTimeout(showTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`${styles.overlay} ${fading ? styles.fadeOut : ""}`}
      role="status"
      aria-label="Loading Reversun"
    >
      <div className={styles.inner}>
        <div className={styles.brandWrap}>
          <Image
            src="/REVERSUN LOGO.png"
            alt="Reversun"
            width={434}
            height={119}
            priority
            className={styles.reversunLogo}
          />
        </div>

        <div className={styles.progressTrack}>
          <div className={styles.progressBar} />
        </div>

        <div className={styles.msmeCard}>
          <Image
            src="/msme-logo.svg"
            alt="MSME Registered Enterprise"
            width={132}
            height={58}
            priority
            className={styles.msmeLogo}
          />
          <div className={styles.msmeMeta}>
            <span className={styles.msmeTitle}>GOVT. OF INDIA • MSME REGISTERED</span>
            <span className={styles.msmeId}>UDYAM-TN-02-0517264</span>
            <span className={styles.msmeSub}>Micro Enterprise (Services) • Chennai, India</span>
          </div>
        </div>
      </div>
    </div>
  );
}
