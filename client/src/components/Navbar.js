import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
      </div>

      <div className="nav-right">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/clubs">Clubs</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login" className="login-btn">Login</Link>
      </div>
    </nav>
  );
}