
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <header className="header">
      <div className="logo">
        <h1>مداد</h1>
        <span>من الحبر تبدأ الحكايات</span>
      </div>

      <nav className="navbar">
        <Link to="/">الرئيسية</Link>
        <Link to="/books">الكتب</Link>
        <Link to="/about">عن مداد</Link>

        {!loading && !user && (
          <>
            <Link to="/login">تسجيل الدخول</Link>
            <Link to="/register">إنشاء حساب</Link>
          </>
        )}

        {!loading && user && (
          <>
            <span>مرحباً، {user.name}</span>
            <button type="button" onClick={handleLogout}>
              تسجيل الخروج
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
