import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaEye } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { IoMdAddCircleOutline } from "react-icons/io";

function Customer() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = await axios.get('https://dummyjson.com/users');
      setData(response.data.users);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  //delete user
   const handleDelete = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this user?");
    if (!confirm) return;

    try {
      await axios.delete(`https://dummyjson.com/users/${id}`);
      alert("User deleted successfully.");
    } catch (err) {
      console.error("Error deleting user:", err);
      alert("Something went wrong while deleting.");
    }
  };

  const filteredData = data.filter((x) =>
    x.firstName.toLowerCase().includes(search.toLowerCase()) ||
    x.email.toLowerCase().includes(search.toLowerCase()) 
  );

  const clearSearch = () => setSearch("");

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">USERS DATA</h2>

      <div className="d-flex justify-content-center mb-3">
        <input
          type="text"
          className="form-control me-2" 
          style={{ maxWidth: "40%", borderRadius: "8px" }}
          placeholder="Search by name or email "
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          className="btn btn-secondary btn-sm"
          onClick={clearSearch}>Clear Filter
        </button>
         <button
          className="btn btn-warning btn-sm" style={{marginLeft: "200px"}}
          onClick={() => {navigate(`/createcustomer`)}}> <IoMdAddCircleOutline size={20}/> Create Customer
        </button>
      </div>

      <table className="table table-bordered text-center">
        <thead className="table-light">
          <tr>
            <th>FIRSTNAME</th>
            <th>AGE</th>
            <th>GENDER</th>
            <th>EMAIL</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((x) => (
              <tr key={x.id}>
                <td>{x.firstName}</td>
                <td>{x.age}</td>
                <td>{x.gender}</td>
                <td>{x.email}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => navigate(`/customer/${x.id}`)}
                  >
                    <FaEye />
                  </button>
                  <button className="btn btn-warning btn-sm me-2" onClick={() => navigate(`/customers/update/${x.id}`)}>
                    <FaRegEdit />
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(x.id)}>
                    <MdDelete />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No users found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Customer;
