import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.dot} aria-hidden></span>
          <span>Unelma Blog</span>
        </Link>

        <nav className={styles.links} aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/about">About</Link>
          <a
            href="https://unelmaplatforms.com"
            target="_blank"
            rel="noreferrer"
          >
            Unelma
          </a>
        </nav>

        <div className={styles.actions}>
          <Link to="/get-started" className={styles.cta}>
            Get Started
          </Link>
          <button className={styles.burger} aria-label="Open menu">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
