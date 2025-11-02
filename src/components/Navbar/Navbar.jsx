import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Unelma Platform
        </Link>
        <div className={styles.links}>
          <Link to="/">Home</Link>
          <a
            href="https://unelmaplatforms.com"
            target="_blank"
            rel="noreferrer"
          >
            Unelma
          </a>
        </div>
      </div>
    </nav>
  );
}
