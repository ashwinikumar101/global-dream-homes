import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {

  const user = localStorage.getItem("user");

  const logout = () => {

    localStorage.removeItem("user");

    window.location.href = "/login";

  };

  return (

    <nav>

      <h1 className="logo">
        Global Dream Homes 🌍
      </h1>

      <div>

        <Link to="/">🏠 Home</Link>

        <Link to="/buy">🏡 Buy</Link>

        <Link to="/rent">🏢 Rent</Link>

        <Link to="/favorites">❤️ Favorites</Link>

        <Link to="/upload">📤 Upload</Link>

        <Link to="/dashboard">📊 Dashboard</Link>

        <Link to="/contact">📞 Contact</Link>

        {!user && (
          <Link to="/login">
            🔐 Login
          </Link>
        )}

        {!user && (
          <Link to="/register">
            📝 Register
          </Link>
        )}

        {user && (

          <span
            style={{
              color: "white",
              fontWeight: "bold",
              marginLeft: "10px",
              marginRight: "10px"
            }}
          >
            👋 Welcome, {user}
          </span>

        )}

        {user && (

          <button
            onClick={logout}
            style={{
              padding: "10px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              background: "#e74c3c",
              color: "white"
            }}
          >
            Logout 🚪
          </button>

        )}

        <button
          className="dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode
            ? "☀️ Light Mode"
            : "🌙 Dark Mode"}
        </button>

      </div>

    </nav>

  );

}

export default Navbar;