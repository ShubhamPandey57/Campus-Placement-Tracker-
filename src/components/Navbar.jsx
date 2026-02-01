import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark shadow">
      <div className="container-fluid px-5">
        {/* Brand */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          Campus Placement Tracker
        </Link>

        {/* Desktop Navigation */}
        <div className="d-flex gap-4">
          <Link className="nav-link text-white fs-5" to="/">
            Dashboard
          </Link>
          <Link className="nav-link text-white fs-5" to="/companies">
            Companies
          </Link>
          <Link className="nav-link text-white fs-5" to="/analytics">
            Analytics
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
