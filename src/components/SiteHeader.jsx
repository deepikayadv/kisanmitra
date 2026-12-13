import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useFarmer } from "../context/FarmerContext.jsx";

const navigation = [
  { to: "/", label: "Home" }, { to: "/crops", label: "Crop Calendar" },
  { to: "/planner", label: "Crop Planner" }, { to: "/recommendations", label: "Crop Advisor" },
  { to: "/schemes", label: "Schemes" }, { to: "/market", label: "Mandi Prices" }, { to: "/weather", label: "Weather" }
];
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentFarmer, logout } = useFarmer();
  function closeMenu() { setMenuOpen(false); }
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" to="/" onClick={closeMenu}><span className="brand-icon" aria-hidden="true">🌱</span><span><strong>KisanMitra</strong><small>Farmer Support Portal</small></span></Link>
    <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
    <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Main navigation">
      {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} onClick={closeMenu}>{item.label}</NavLink>)}
      {currentFarmer ? <><NavLink className="nav-login" to="/profile" onClick={closeMenu}>My Profile</NavLink><NavLink className="nav-link" to="/expenses" onClick={closeMenu}>Expenses</NavLink><NavLink className="nav-link" to="/saved-schemes" onClick={closeMenu}>Saved Schemes</NavLink><NavLink className="nav-link" to="/notifications" onClick={closeMenu}>Notifications</NavLink><button className="nav-logout" onClick={() => { logout(); closeMenu(); }}>Logout</button></> : <NavLink className="nav-login" to="/login" onClick={closeMenu}>Farmer Login</NavLink>}
    </nav>
  </div></header>;
}
