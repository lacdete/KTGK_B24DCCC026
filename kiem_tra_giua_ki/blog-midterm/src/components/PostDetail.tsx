import { Link, useNavigate, useParams } from "react-router-dom";
import { usePosts } from "../context/PostsContext";

export default function PostDetail() {
  const { id } = useParams();
  const { posts, deletePost } = usePosts();
  const nav = useNavigate();
  const post = posts.find(p => p.id === id);

  if (!post) return <div>Không tìm thấy bài viết.</div>;

  const date = new Date(post.createdAt).toLocaleString();

  const onDelete = () => {
    if (confirm("Bạn có chắc muốn xóa bài viết này?")) {
      deletePost(post.id);
      alert("Đã xoá!");
      nav("/");
    }
  };

  return (
    <div className="detail">
      <img src={post.thumbnail} alt={post.title} />
      <h1>{post.title}</h1>
      <p className="meta">Tác giả: {post.author} • {date} • {post.category}</p>
      <p className="content">{post.content}</p>

      <div className="actions">
        <button className="btn" onClick={() => nav(-1)}>Quay lại</button>
        <Link className="btn" to={`/posts/edit/${post.id}`}>Chỉnh sửa</Link>
        <button className="btn danger" onClick={onDelete}>Xóa bài viết</button>
      </div>
    </div>
  );
}