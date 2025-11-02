import React from "react";
import { Link } from "react-router-dom";
import styles from "./PostCard.module.css";

export default function PostCard({ post }) {
  const attrs = post.attributes || {};
  const rel = attrs.cover?.data?.attributes;
  const imageUrl = rel?.url
    ? `${import.meta.env.VITE_API_URL}${rel.url}`
    : null;

  return (
    <article className={styles.card}>
      {imageUrl && (
        <img src={imageUrl} alt={attrs.title} className={styles.cover} />
      )}
      <div className={styles.body}>
        <h3>{attrs.title}</h3>
        <p>{attrs.excerpt}</p>
        <Link to={`/posts/${attrs.slug}`} className={styles.read}>
          Read more →
        </Link>
      </div>
    </article>
  );
}
