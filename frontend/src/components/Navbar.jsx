import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/events", label: "Manage events" },
  { to: "/register", label: "Student registration" },
  { to: "/registrations", label: "Registrations" },
];

export default function Navbar() {
  return (
    <header className="topbar">
      <NavLink className="brand" to="/" aria-label="Campus Events home">
        <span className="brand-mark">C</span>
        <span>Campus<span className="brand-accent">Events</span></span>
      </NavLink>
      <nav className="main-nav" aria-label="Main navigation">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
