import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark sticky-top">
      <div className="container">
        <div className="navbar-nav">
          <Link className="nav-link" to="/">
            User Behavior Data
          </Link>

          <Link className="nav-link" to="/search">
            Search Through Dataset
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;