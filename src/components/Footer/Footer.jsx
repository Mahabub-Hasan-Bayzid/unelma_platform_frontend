import React from "react";
import Newsletter from "../Newsletter/Newsletter";
import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.brand}>Unelma Platforms</div>
          <p className={styles.desc}>
            Modern software & platform engineering for education and business.
          </p>

          <div className={styles.links}>
            <Link to="/about">About</Link>
            <Link to="/careers">Careers</Link>
            <a href="mailto:hello@unelmamail.com">Contact</a>
          </div>
        </div>

        <aside className={styles.right}>
          <Newsletter />
        </aside>
      </div>

      <div className={styles.bottom}>
        <small>
          © {new Date().getFullYear()} Unelma Platforms. All rights reserved.
        </small>
        <div className={styles.socials}>
          <a href="#" aria-label="Twitter">
            Twitter
          </a>
          <a href="#" aria-label="LinkedIn">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
