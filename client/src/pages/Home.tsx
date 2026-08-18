import { Link } from "react-router-dom";
import { useAuth } from "../context/auth-context";

export default function Home() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="home-page">
        <h1>Social Network</h1>
        <div className="home-actions">
          <Link className="button-link" to="/login">
            Đăng nhập
          </Link>
          <Link className="button-link button-link-outline" to="/register">
            Đăng ký
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <h1>Chào, {user.username}!</h1>
      <p>{user.email}</p>
      <button type="button" onClick={logout}>
        Đăng xuất
      </button>
    </div>
  );
}
