import { IoMdMail, IoMdNotifications } from "react-icons/io";
import "bootstrap/dist/css/bootstrap.min.css";
import { FiLogIn } from "react-icons/fi";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      {/* Left: Logo */}
      <h2 className="fw-bold fs-5 mb-0 text-white">My Dashboard</h2>

      {/* Mobile Toggle Button */}
      <button
        className="navbar-toggler ms-auto"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarContent"
        aria-controls="navbarContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Collapsible Section */}
      <div className="collapse navbar-collapse" id="navbarContent">
        {/* Center: Title */}
        <div className="mx-auto text-center">
          <h3 className="fw-bold fs-5 mb-0 text-white">Mobify Hub</h3>
        </div>

        {/* Right: Icons */}
        <div className="d-flex align-items-center ms-auto">
          {/* <IoMdMail className="me-3 text-white" size={22} />
          <IoMdNotifications className="me-3 text-white" size={22} /> */}
          <Link to="login">
            <FiLogIn className="text-white" size={22} />
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;
