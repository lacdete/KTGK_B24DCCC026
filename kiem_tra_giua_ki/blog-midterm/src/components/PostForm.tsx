import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import type { Category } from "../types";
import { usePosts } from "../context/PostsContext";

type Props = { mode: "create" | "edit" };

export default function PostForm({ mode }: Props) {
  const { posts, createPost, updatePost } = usePosts();
  const { id } = useParams();
  const nav = useNavigate();

  const current = useMemo(() => posts.find(p => p.id === id), [posts, id]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<Category>("Công nghệ");
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (mode === "edit" && current) {
      setTitle(current.title);
      setAuthor(current.author);
      setThumbnail(current.thumbnail);
      setContent(current.content);
      setCategory(current.category);
    }
  }, [mode, current]);

  const validate = () => {
    const e: string[] = [];
    if (title.trim().length < 10) e.push("Tiêu đề phải có ít nhất 10 ký tự");
    if (author.trim().length < 3) e.push("Tác giả phải có ít nhất 3 ký tự");
    if (content.trim().length < 50) e.push("Nội dung phải có ít nhất 50 ký tự");
    setErrors(e);
    return e.length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    if (mode === "create") {
      const newId = createPost({ title, author, thumbnail, content, category });
      alert("Đăng bài thành công!");
      nav(`/posts/${newId}`);
    } else if (mode === "edit" && current) {
      updatePost(current.id, { title, author, thumbnail, content, category });
      alert("Cập nhật thành công!");
      nav(`/posts/${current.id}`);
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <h2>{mode === "create" ? "Tạo bài viết" : "Chỉnh sửa bài viết"}</h2>

      {errors.length > 0 && (
        <div className="errors">
          {errors.map((e) => <div key={e}>• {e}</div>)}
        </div>
      )}

      <label>Tiêu đề</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />

      <label>Tác giả</label>
      <input value={author} onChange={(e) => setAuthor(e.target.value)} />

      <label>URL ảnh thumbnail</label>
      <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />

      <label>Nội dung</label>
      <textarea
        rows={10}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <label>Thể loại</label>
      <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>

      <div className="form-actions">
        <button type="submit" className="btn primary">
          {mode === "create" ? "Đăng bài" : "Cập nhật"}
        </button>
        <button type="button" className="btn" onClick={() => (mode === "create" ? history.back() : history.back())}>
          Hủy
        </button>
      </div>
    </form>
  );
}