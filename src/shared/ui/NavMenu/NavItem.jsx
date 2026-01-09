import { NavLink } from "react-router";

export function NavItem({ navTo, title }) {
  return (
    <NavLink
      to={navTo}
      end={navTo === "/"}
      className={({ isActive }) =>
        `tab-btn ${isActive ? "tab-btn--active" : "tab-btn--inactive"}`
      }
    >
      {title}
    </NavLink>
  );
}
