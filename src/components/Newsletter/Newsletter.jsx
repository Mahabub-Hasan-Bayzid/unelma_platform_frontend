import React, { useState } from "react";
import styles from "./Newsletter.module.css";

export default function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      // placeholder: replace with your actual API call (Mailchimp, SendGrid, UnelmaMail etc.)
      // Example: await fetch('/api/subscribe', { method:'POST', body: JSON.stringify({ email }) })
      await new Promise((resolve) => setTimeout(resolve, 700));
      setStatus({ ok: true, msg: "Subscribed — check your inbox!" });
      setEmail("");
      if (onSubscribe) onSubscribe(email);
    } catch (err) {
      setStatus({ ok: false, msg: "Subscription failed. Try again later." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.box}>
      <h4>Subscribe to our newsletter</h4>
      <p className={styles.subtitle}>
        Weekly product updates, engineering insights & jobs.
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={styles.input}
          aria-label="Email address"
        />
        <button className={styles.btn} disabled={loading} type="submit">
          {loading ? "Subscribing…" : "Subscribe"}
        </button>
      </form>

      {status && (
        <div className={status.ok ? styles.success : styles.error}>
          {status.msg}
        </div>
      )}
    </div>
  );
}
