import { SEARCH_KEY } from "./constants.js";

export function searchPath({ type, keyword }) {
  if (type === SEARCH_KEY.all) return "/search";
  const key = type === SEARCH_KEY.user ? "user" : "keywords";
  return "/search?" + new URLSearchParams({ [key]: keyword.trim() });
}

export function galleryImage(post) {
  const id = post.postId;
  return {
    src: post.url,
    postId: typeof id === "string" || Number.isFinite(id) ? String(id) : undefined,
    user: post.user,
    caption: post.message,
    width: 300,
    height: 200,
  };
}

export function deletePath(postId) {
  if (!postId?.trim() || postId === "." || postId === "..") return null;
  return "/post/" + encodeURIComponent(postId);
}
