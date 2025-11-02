import { rawApi } from "../api";

export async function uploadFile(file) {
  const form = new FormData();
  form.append("files", file);
  const token = localStorage.getItem("jwt");
  const headers = { "Content-Type": "multipart/form-data" };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await rawApi.post("/api/upload", form, { headers });
  return res.data;
}
