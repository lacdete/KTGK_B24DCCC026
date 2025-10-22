import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="nav">
      <div className="nav-left" onClick={() => navigate("/")}>
        <span className="logo">
          <span className="accent">TS</span> Blog
        </span>
      </div>

      <div className="nav-links">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Trang chủ
        </NavLink>

        <NavLink
          to="/create"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Viết bài
        </NavLink>
      </div>
    </nav>
  );
}