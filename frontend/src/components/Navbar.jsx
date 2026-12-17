import { NavLink, useNavigate } from "react-router-dom";
import { Home, Compass, UserRound, LogOut, Radio } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const leave = () => { logout(); navigate("/login"); };
  return <header className="topbar">
    <div className="topbar-inner">
      <NavLink to="/" className="brand"><span className="brand-mark"><Radio size={19}/></span> connectly</NavLink>
      <nav className="nav-links">
        <NavLink to="/" end><Home size={18}/> <span>Home</span></NavLink>
        <NavLink to="/discover"><Compass size={18}/> <span>Discover</span></NavLink>
        <NavLink to="/profile"><UserRound size={18}/> <span>Profile</span></NavLink>
      </nav>
      <div className="nav-user"><Avatar user={user} size="sm"/><span>@{user?.username}</span><button className="icon-button" title="Log out" onClick={leave}><LogOut size={18}/></button></div>
    </div>
  </header>;
}
