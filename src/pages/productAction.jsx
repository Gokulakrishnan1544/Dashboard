import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function ProductAction() {
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    brand: "",
    rating: "",
    stock: ""
  });

  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = await axios.get(`https://dummyjson.com/products/${id}`);
      setForm(response.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const Update = async () => {
    try {
      await axios.put(`https://dummyjson.com/products/${id}`, form);
      alert("Product updated successfully");
      navigate(-1);
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-4">
              <button className="btn btn-secondary mb-3" onClick={() => navigate(-1)}>Back</button>
              <h3 className="text-center mb-4">Update Product</h3>

              {[
                { label: 'Title', key: 'title', type: 'text' },
                { label: 'Price', key: 'price', type: 'number' },
                { label: 'Category', key: 'category', type: 'text' },
                { label: 'Brand', key: 'brand', type: 'text' },
                { label: 'Rating', key: 'rating', type: 'text' },
                { label: 'Stock', key: 'stock', type: 'text' }
              ].map(({ label, key, type }) => (
                <div className="mb-3" key={key}>
                  <label className="form-label">{label}</label>
                  <input
                    type={type}
                    className="form-control"
                    value={form[key]}
                    onChange={(e) =>
                      setForm({ ...form, [key]: type === 'number' ? parseFloat(e.target.value) : e.target.value })
                    }
                  />
                </div>
              ))}

              <div className="d-flex justify-content-end">
                <button className="btn btn-success me-2" onClick={Update}>Update</button>
                <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductAction;
