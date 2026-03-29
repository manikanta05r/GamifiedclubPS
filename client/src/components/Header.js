import "./Header.css";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <div className="top-header">
      <div className="left">
        <img src={logo} alt="" />
        <div>
          <h2>ANDHRA LOYOLA INSTITUTE OF ENGINEERING & TECHNOLOGY</h2>
          <p>Autonomous | NAAC A+ | NBA</p>
        </div>
      </div>
      <div className="right">
        <span className="badge green">NAAC A+</span>
        <span className="badge blue">NBA</span>
      </div>
    </div>
  );
}