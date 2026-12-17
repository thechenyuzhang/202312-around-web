import { SEARCH_KEY } from "./constants.js";
import { galleryImage, searchPath, deletePath } from "./posts.js";

test("each search mode sends exactly one intended filter or none", () => {
  const keyword = "  C++ & tea #1  ";
  expect(searchPath({ type: SEARCH_KEY.all })).toBe("/search");
  for (const [type, key] of [[SEARCH_KEY.user, "user"], [SEARCH_KEY.keyword, "keywords"]]) {
    const path = searchPath({ type, keyword });
    const url = new URL(path, "http://localhost");
    expect([...url.searchParams]).toEqual([[key, keyword.trim()]]);
  }
});

test("a gallery image retains its server ID as a single path segment", () => {
  expect(deletePath(galleryImage({ postId: "a/b" }).postId)).toBe("/post/a%2Fb");
  expect(deletePath(galleryImage({ postId: 0 }).postId)).toBe("/post/0");
});

test("a missing or invalid ID cannot become a delete request", () => {
  for (const postId of [null, undefined, " ", ".", "..", {}, [], false]) {
    expect(deletePath(galleryImage({ postId }).postId)).toBeNull();
  }
});
