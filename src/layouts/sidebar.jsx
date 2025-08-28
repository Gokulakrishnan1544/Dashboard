import { FaHome, FaProductHunt } from "react-icons/fa";
import { IoPieChartSharp, IoChatbubbleEllipses, IoMail, IoSettingsSharp, } from "react-icons/io5";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from "react";
import { IoMdAddCircleOutline } from "react-icons/io";
import { FaEye } from "react-icons/fa";

function Sidebar() {
  const [openProducts, setOpenProducts] = useState(false);
  const [openCustomers, setOpenCustomers] = useState(false);

  return (
    <div className="bg-dark text-white vh-100 p-3" style={{ width: "220px" }}>
      <nav>
        <ul className="nav flex-column">
          <li className="nav-item">
            <Link className="nav-link text-white mt-2" to="/dashboard">
              <FaHome /> Dashboard
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white mt-2" to="/charts">
              <IoPieChartSharp /> Charts
            </Link>
          </li>

          {/* <li className="nav-item">
            <Link className="nav-link text-white mt-2" to="/chat">
              <IoChatbubbleEllipses /> Chat
            </Link>
          </li> */}

          {/* Products Dropdown */}
          <li className="nav-item">
            <span
              className="nav-link text-white mt-2"
              onClick={() => setOpenProducts(!openProducts)}
              style={{ cursor: "pointer" }}
            >
              <FaProductHunt /> Products
            </span>
            {openProducts && (
              <ul className="nav flex-column ms-3">
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/createproduct">
                    <IoMdAddCircleOutline /> Create Product
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/products">
                    <FaEye /> View Products
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Customers Dropdown */}
          <li className="nav-item">
            <span
              className="nav-link text-white mt-2"
              onClick={() => setOpenCustomers(!openCustomers)}
              style={{ cursor: "pointer" }}
            >
              <FaProductHunt /> Customers
            </span>
            {openCustomers && (
              <ul className="nav flex-column ms-3">
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/createcustomer">
                    <IoMdAddCircleOutline /> Create Customer
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/customers">
                    <FaEye />  View Customers
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* <li className="nav-item">
            <Link className="nav-link text-white mt-2" to="/mailbox">
              <IoMail /> Mailbox
            </Link>
          </li> */}

          <li className="nav-item">
            <Link className="nav-link text-white mt-2" to="/settings">
              <IoSettingsSharp /> Settings
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
