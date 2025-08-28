import { IoMdMail, IoMdNotifications } from "react-icons/io"; 
import 'bootstrap/dist/css/bootstrap.min.css';
import { FiLogIn } from "react-icons/fi";
import {Link} from "react-router-dom";

function Header() {
  return (
    <>
      <div className="bg-dark text-white d-flex justify-content-between align-items-center p-3" style={{ height: "60px" }}>
        <div className="d-flex align-items-center">
          <h2 className="fw-bold fs-5 mb-0">My Dashboard</h2>
        </div>

        {/* Center: name */}
        <div>
          <h3 className="fw-bold fs-5 mb-0">Mobify Hub</h3>
        </div>

        {/* Right: Icons */}
        <div>
          <IoMdMail className="me-3" size={28} />
          <IoMdNotifications className="me-3" size={28} />
          <Link to = "login"><FiLogIn className="me-3 text-white" size={28}/></Link>
        </div>
        </div>
      
    </>
  );
}

export default Header;
