import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const logout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="logo">Living Code Museum</div>

      <div className="nav-links">
        <Link to="/home">Home</Link>

        {/* ADMIN ONLY */}
        {user?.email === "admin@gmail.com" && (
          <Link to="/add">Add Problem</Link>
        )}

        <span className="user-email">{user?.email}</span>

        <button className="primary-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
