
import { Link } from "react-router-dom";

function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand navbar-${props.mood} bg-${props.mood}`}>
      <div className="container-fluid">

        <Link className="navbar-brand" to="/">
          {props.title}
        </Link>

        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link active" to="/">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/about">
              About
            </Link>
          </li>
        </ul>

        <div className={`form-check form-switch text-${props.mood === 'light' ? 'dark' : 'light'}`}>
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id="darkMode"
            checked={props.mood === 'dark'}
            onChange={props.togglemode}
          />

          <label className="form-check-label" htmlFor="darkMode">
            Enable Dark Mode
          </label>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
