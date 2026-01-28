import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>LMS</h2>
      <div className="nav-links">
        <NavLink to="/" className={({isActive})=>isActive?'active':''}>Home</NavLink>
        <NavLink to="/about" className={({isActive})=>isActive?'active':''}>About</NavLink>
        <NavLink to="/login" className={({isActive})=>isActive?'active':''}>Login</NavLink>
        <NavLink to="/register" className={({isActive})=>isActive?'active':''}>Register</NavLink>
      </div>
    </nav>
  );
}
