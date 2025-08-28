import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import { MdEmail } from "react-icons/md";
import { FaPhoneAlt, FaBirthdayCake, FaCalendarAlt, FaCity, } from "react-icons/fa";
import { FaCircleUser } from "react-icons/fa6";
import { PiGenderIntersexFill } from "react-icons/pi";

function CreateCustomer() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    birthDate: '',
    city: '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!form.firstName) err.firstName = "First name is required";
    if (!form.lastName) err.lastName = "Last name is required";
    if (!form.email) err.email = "Email is required";
    if (!form.phone) err.phone = "Phone is required";
    if (!form.username) err.username = "Username is required";
    if (!form.age || isNaN(form.age)) err.age = "Valid age required";
    if (!form.gender) err.gender = "Gender is required";
    if (!form.birthDate) err.birthDate = "DOB required";
    if (!form.city) err.city = "City is required";
    return err;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const formErrors = validate();
    if (Object.keys(formErrors).length !== 0) {
      setErrors(formErrors);
      return;
    }

    try {
      const res = await axios.post('https://dummyjson.com/users/add', form); // use your API here
      console.log(res.data);
      alert("Customer created successfully");
      navigate(-1);
    } catch (err) {
      console.error("Error creating customer:", err);
      alert("Failed to create customer");
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="card shadow-lg" style={{ width: "30rem" }}>
        <div className="card-body text-center">
          <FaCircleUser size={100} className="mb-3" />
          <h4 className="mb-4">Create New Customer</h4>

          {/* Form Inputs */}
          <div className="text-start">
            <div className="mb-3">
              <label>First Name</label>
              <input type="text" name="firstName" className="form-control" value={form.firstName} onChange={handleChange} />
              {errors.firstName && <small className="text-danger">{errors.firstName}</small>}
            </div>

            <div className="mb-3">
              <label>Last Name</label>
              <input type="text" name="lastName" className="form-control" value={form.lastName} onChange={handleChange} />
              {errors.lastName && <small className="text-danger">{errors.lastName}</small>}
            </div>

            <div className="mb-3">
              <label>Username</label>
              <input type="text" name="username" className="form-control" value={form.username} onChange={handleChange} />
              {errors.username && <small className="text-danger">{errors.username}</small>}
            </div>

            <div className="mb-3">
              <label><MdEmail /> Email</label>
              <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} />
              {errors.email && <small className="text-danger">{errors.email}</small>}
            </div>

            <div className="mb-3">
              <label><FaPhoneAlt /> Phone</label>
              <input type="text" name="phone" className="form-control" value={form.phone} onChange={handleChange} />
              {errors.phone && <small className="text-danger">{errors.phone}</small>}
            </div>

            <div className="mb-3">
              <label><FaBirthdayCake /> Age</label>
              <input type="number" name="age" className="form-control" value={form.age} onChange={handleChange} />
              {errors.age && <small className="text-danger">{errors.age}</small>}
            </div>

            <div className="mb-3">
              <label><PiGenderIntersexFill /> Gender</label>
              <select name="gender" className="form-select" value={form.gender} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {errors.gender && <small className="text-danger">{errors.gender}</small>}
            </div>

            <div className="mb-3">
              <label><FaCalendarAlt /> Birth Date</label>
              <input type="date" name="birthDate" className="form-control" value={form.birthDate} onChange={handleChange} />
              {errors.birthDate && <small className="text-danger">{errors.birthDate}</small>}
            </div>

            <div className="mb-3">
              <label><FaCity /> City</label>
              <input type="text" name="city" className="form-control" value={form.city} onChange={handleChange} />
              {errors.city && <small className="text-danger">{errors.city}</small>}
            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex justify-content-between mt-4">
            <button className="btn btn-success" onClick={handleSubmit}>Create</button>
            <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateCustomer;
