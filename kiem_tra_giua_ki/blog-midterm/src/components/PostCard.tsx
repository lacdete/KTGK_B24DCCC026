import { Link } from "react-router-dom";
import type { Post } from "../types";
import { usePosts } from "../context/PostsContext";

export default function PostCard({ post }: { post: Post }) {
  const { deletePost } = usePosts();
  const short = post.content.slice(0, 100) + (post.content.length > 100 ? "..." : "");

  const onDelete = () => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      deletePost(post.id);
      alert("Đã xoá!");
    }
  };

  const date = new Date(post.createdAt).toLocaleDateString();

  return (
    <div className="card">
      <img src={post.thumbnail} alt={post.title} />
      <div className="card-body">
        <h3>{post.title}</h3>
        <p className="meta">Tác giả: {post.author} • {date}</p>
        <p className="desc">{short}</p>
        <div className="actions">
          <Link to={`/posts/${post.id}`} className="btn">Đọc thêm</Link>
          <button onClick={onDelete} className="btn danger">Xóa</button>
        </div>
      </div>
    </div>
  );
}