import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { usePosts } from "../context/PostsContext";
import PostCard from "./PostCard";

export default function PostList() {
  const { posts } = usePosts();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const k = q.trim().toLowerCase();
    return k ? posts.filter(p => p.title.toLowerCase().includes(k)) : posts;
  }, [q, posts]);

  return (
    <div>
      <div className="toolbar">
        <h2>Tổng số bài viết: {filtered.length}</h2>
        <input
          placeholder="Tìm theo tiêu đề..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Link to="/create" className="btn primary">Viết bài mới</Link>
      </div>

      <div className="grid">
        {filtered.map(p => <PostCard key={p.id} post={p} />)}
      </div>
    </div>
  );
}