import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../../context/AuthContext";

import "./index.css";

function Navbar() {
  const { logout } =useContext(AuthContext);

  const navigate =useNavigate();

  const handleLogout = () => {logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">CrediKhaata</h2>

      <div className="nav-links">
        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/add-customer">
          Add Customer
        </Link>

        <Link to="/add-loan">
          Add Loan
        </Link>

        <Link to="/add-repayment">
          Repayment
        </Link>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;