import { NavLink } from "react-router-dom";
import "../styles/App.css";

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header__brand">
        CountryPeek
      </NavLink>

      <nav className="header__nav" aria-label="Main navigation">
        <ul className="header__list">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "header__link active" : "header__link"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/favourites"
              className={({ isActive }) =>
                isActive ? "header__link active" : "header__link"
              }
            >
              Favourites
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;