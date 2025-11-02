import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchPostBySlug } from "../services/posts";

export default function PostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    if (!slug) return;
    fetchPostBySlug(slug)
      .then((resp) => {
        const items = resp.data || [];
        setPost(items[0]);
      })
      .catch(console.error);
  }, [slug]);

  if (!post)
    return <div style={{ maxWidth: 1000, margin: "0 auto" }}>Loading...</div>;

  const attrs = post.attributes;
  const imageUrl = attrs.cover?.data?.attributes?.url
    ? `${import.meta.env.VITE_API_URL}${attrs.cover.data.attributes.url}`
    : null;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <h1>{attrs.title}</h1>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={attrs.title}
          style={{ width: "100%", borderRadius: 8 }}
        />
      )}
      <div
        dangerouslySetInnerHTML={{ __html: attrs.content }}
        style={{ marginTop: "1rem" }}
      />
    </div>
  );
}
