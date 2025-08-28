import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
// import 'bootstrap/dist/css/bootstrap.min.css';
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaBirthdayCake } from "react-icons/fa";
import { PiGenderIntersexFill } from "react-icons/pi";
import { FaCalendarAlt } from "react-icons/fa";
import { FaCity } from "react-icons/fa";
import { FaCircleUser } from "react-icons/fa6";

const CustomersDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  const fetchProduct = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/users/${id}`);
      setUser(res.data);
    } catch (err) {
      console.error('Error fetching product:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  if (!user) return <div className="text-center mt-5">user not found</div>;

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="card shadow-lg" style={{ width: "25rem" }}>
        <div className="card-body text-center">
              
                <FaCircleUser size={125} />
          
          <h4 className="card-title">
            {user.firstName} {user.lastName}
          </h4>
          <p className="text-muted">@{user.username}</p>

          <hr />

          <ul className="list-group list-group-flush text-start">
            <li className="list-group-item"><strong><MdEmail /> Email:</strong> {user.email}</li>
            <li className="list-group-item"><strong><FaPhoneAlt /> Phone:</strong> {user.phone}</li>
            <li className="list-group-item"><strong><FaBirthdayCake /> Age:</strong> {user.age}</li>
            <li className="list-group-item"><strong><PiGenderIntersexFill /> Gender:</strong> {user.gender}</li>
            <li className="list-group-item"><strong><FaCalendarAlt /> DOB:</strong> {user.birthDate}</li>
            <li className="list-group-item"><strong><FaCity /> City:</strong> {user.address?.city}</li>
          </ul>

          <div className="d-flex justify-content-between mt-4">
            <button className="btn btn-primary" onClick={() => navigate(-1)}>
              Back
            </button>
            <button className="btn btn-danger">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};


export default CustomersDetails;
