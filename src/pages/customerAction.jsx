import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function CustomersAction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Load customer data on mount
  useEffect(() => {
    const storedCustomers = JSON.parse(localStorage.getItem("customers")) || [];
    console.log("Loaded Customers:", storedCustomers);
    console.log("Looking for ID:", id);

    const customer = storedCustomers.find((cust) => String(cust.id) === String(id));

    if (customer) {
      console.log("Customer found:", customer);
      setFormData(customer);
    } else {
      alert("Customer not found");
      navigate("/customers");
    }
  }, [id, navigate]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const customers = JSON.parse(localStorage.getItem("customers")) || [];

    const updatedCustomers = customers.map((cust) =>
      String(cust.id) === String(id) ? { ...cust, ...formData } : cust
    );

    localStorage.setItem("customers", JSON.stringify(updatedCustomers));
    alert("Customer updated successfully");
    navigate("/customers");
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <button className="btn btn-secondary mb-3" onClick={() => navigate("/customers")}>
        Back
      </button>

      <h2 className="text-center mb-4">Update Customer</h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <div className="form-group mb-3">
          <label>Name</label>
          <input
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group mb-3">
          <label>Email</label>
          <input
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group mb-3">
          <label>Phone</label>
          <input
            className="form-control"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group mb-4">
          <label>Address</label>
          <input
            className="form-control"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="d-flex justify-content-end">
          <button type="submit" className="btn btn-success me-2">Update</button>
          <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CustomersAction;
