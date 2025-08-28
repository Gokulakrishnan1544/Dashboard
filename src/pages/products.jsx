import React, { useEffect, useState } from "react";
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaEye } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { IoMdAddCircleOutline } from "react-icons/io";

function Products() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const fetchData = async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products/category/smartphones");
      setData(response.data.products);
      setFiltered(response.data.products);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (location.state?.updatedProduct) {
      const updated = location.state.updatedProduct;
      const updatedData = data.map(item =>
        item.id === updated.id ? { ...item, ...updated } : item
      );
      setData(updatedData);
      setFiltered(updatedData);
    }
  }, [location.state]);

  const Delete = async (id) => {
    try {
      await axios.delete(`https://dummyjson.com/products/${id}`);
      alert('Product deleted successfully!');
      const updated = data.filter(item => item.id !== id);
      setData(updated);
      setFiltered(updated);
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
  };

  useEffect(() => {
    let result = [...data];

    if (searchTerm) {
      result = result.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFiltered(result);
  }, [searchTerm, data]);

  return (
    <div className="container">
      <h2 className="text-center my-4">Smartphones</h2>

      {/* Filter */}
      <div className="row mb-4 justify-content-center align-items-center">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Title"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          
          />
        </div>
        <div className="col-auto">
          <button className="btn btn-secondary btn-sm" onClick={clearFilters}>
            Clear Filter
          </button>
        </div>
         <div className="col-auto">
          <button className="btn btn-warning btn-sm" onClick={() => {navigate(`/createproduct`)}}>
           <IoMdAddCircleOutline size={20}/> Create Product
          </button>
        </div>
      </div>

      {/* Table */}
      <table className="table table-striped m-2">
        <thead>
          <tr className="text-center">
            <th>TITLE</th>
            <th>PRICE</th>
            <th>STOCK</th>
            <th>RATING</th>
            <th>ACTION</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((x) => (
            <tr className="text-center" key={x.id}>
              <td>{x.title}</td>
              <td>${x.price}</td>
              <td>{x.stock}</td>
              <td>{x.rating}</td>
              <td>
                <FaEye size={30} className="btn btn-primary btn-sm me-2" onClick={() => navigate(`/product/${x.id}`)} />
                <FaRegEdit size={30} className="btn btn-warning btn-sm me-2" onClick={() => navigate(`/update/${x.id}`)} />
                <MdDelete size={30} className="btn btn-danger btn-sm" onClick={() => Delete(x.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
  );
}

export default Products;
