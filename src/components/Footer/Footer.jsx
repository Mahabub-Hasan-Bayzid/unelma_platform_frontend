import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p>
          © {new Date().getFullYear()} Unelma Blog · Built with Strapi & React
        </p>
      </div>
    </footer>
  );
}
