import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          CodeLab Academy
        </Link>

        <button
          className="navbar-toggler bg-light"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        />

        <div className="collapse navbar-collapse" id="nav">

          <ul className="navbar-nav ms-auto gap-2">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/#courses">
                Courses
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/login">
                Login
              </Link>
            </li>

            {/* ✅ REGISTER ADDED HERE */}
            <li className="nav-item">
              <Link className="nav-link btn btn-primary text-white px-3 ms-2" to="/register">
                Register
              </Link>
            </li>

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;