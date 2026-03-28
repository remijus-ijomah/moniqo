import React from "react";
import styles from "./CTA.module.scss";

const CTA = () => {
  return (
    <section className={styles.ctaSection}>
      {/* Heading */}
      <h2 className={styles.ctaTitle}>Ready to Elevate Your Payments?</h2>

      {/* Subtext */}
      <p className={styles.ctaSubtitle}>
        Join thousands of businesses that trust Moniqo for fast, secure, and
        smart transactions.
      </p>

      {/* Buttons */}
      <div className={styles.ctaActions}>
        <button className={styles["btn-primary"]}>Start Free</button>
        <button className={styles["btn-secondary"]}>Request Demo</button>
      </div>

      {/* Optional floating visual effect */}
      <div className={styles.ctaVisual}></div>
    </section>
  );
};

export default CTA;
