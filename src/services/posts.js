import api from "../api";

// fetch all posts with media (cover) and fields
export async function fetchPosts() {
  const res = await api.get("/posts?populate=cover");
  return res.data;
}

// fetch single post by slug
export async function fetchPostBySlug(slug) {
  // filter by slug
  const res = await api.get(`/posts?filters[slug][$eq]=${slug}&populate=cover`);
  return res.data;
}
