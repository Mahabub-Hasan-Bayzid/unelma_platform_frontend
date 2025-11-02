import React, { useEffect, useState } from "react";
import { fetchPosts } from "../services/posts";
import PostCard from "../components/PostCard/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts()
      .then((resp) => {
        setPosts(resp.data || []);
      })
      .catch(console.error);
  }, []);

  return (
    <div
      style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gap: "1rem" }}
    >
      <h1>Latest posts</h1>
      <div style={{ display: "grid", gap: "1rem" }}>
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </div>
  );
}
