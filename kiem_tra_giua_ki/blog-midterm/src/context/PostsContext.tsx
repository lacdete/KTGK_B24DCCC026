import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Post } from "../types";
import { seedPosts } from "../data";

type PostsContextType = {
  posts: Post[];
  createPost: (p: Omit<Post, "id" | "createdAt">) => string; // return new id
  updatePost: (id: string, p: Omit<Post, "id" | "createdAt">) => void;
  deletePost: (id: string) => void;
};

const PostsContext = createContext<PostsContextType | null>(null);

const LS_KEY = "midterm_posts";

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      setPosts(JSON.parse(raw));
    } else {
      setPosts(seedPosts);
      localStorage.setItem(LS_KEY, JSON.stringify(seedPosts));
    }
  }, []);

  useEffect(() => {
    if (posts.length) localStorage.setItem(LS_KEY, JSON.stringify(posts));
  }, [posts]);

  const api: PostsContextType = useMemo(
    () => ({
      posts,
      createPost: (p) => {
        const id = crypto.randomUUID();
        const newPost: Post = { ...p, id, createdAt: new Date().toISOString() };
        setPosts((prev) => [newPost, ...prev]);
        return id;
      },
      updatePost: (id, p) => {
        setPosts((prev) => prev.map((x) => (x.id === id ? { ...x, ...p } : x)));
      },
      deletePost: (id) => {
        setPosts((prev) => prev.filter((x) => x.id !== id));
      },
    }),
    [posts]
  );

  return <PostsContext.Provider value={api}>{children}</PostsContext.Provider>;
}

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePosts must be used within PostsProvider");
  return ctx;
}