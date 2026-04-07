import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      background: "linear-gradient(to right, #03070c, #030607)",
      color: "white"
    }}>
      <h2>🐟 Fish Store</h2>

      <div>
        <Link to="/" style={linkStyle}>🏠 Home</Link>
        <Link to="/cart" style={linkStyle}>🛒 Cart</Link>
        <Link to="/contact" style={linkStyle}>📩 Contact</Link>
      </div>
    </div>
  );
}

const linkStyle = {
  margin: "0 15px",
  color: "white",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Navbar;