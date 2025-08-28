import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import '/src/App.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(res.data);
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
  if (!product) return <div className="text-center mt-5">Product not found</div>;

  return (
    <div className="container my-5">
      <button className="btn btn-secondary mb-4" onClick={() => navigate(-1)}>Back</button>

      <div className="card shadow-lg p-4">
        <div className="row g-4 align-items-center">
          <div className="col-md-5 text-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="img-fluid rounded"
              style={{ maxHeight: '300px', objectFit: 'contain' }}
            />
          </div>

          <div className="col-md-7">
            <div className="card-body">
              <h2 className="card-title mb-3">{product.title}</h2>
              <p className="card-text text-muted">{product.description}</p>
              <h4 className="text-primary">${product.price}</h4>
              <hr />
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Brand:</strong> {product.brand}</p>
              <p><strong>Rating:</strong> {product.rating}</p>
              <p><strong>Stock:</strong> {product.stock}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
