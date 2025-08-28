import Header from "./header";
import Sidebar from "./sidebar";
import Footer from "./footer";
import { Outlet } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Layouts() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="d-flex flex-grow-1">
        {/* Sidebar */}
        <div className="bg-dark text-white p-3" style={{ minHeight: '100%' }}>
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="d-flex flex-column flex-grow-1">
          <div className="flex-grow-1 p-1">
            <Outlet />
          </div>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default Layouts;
