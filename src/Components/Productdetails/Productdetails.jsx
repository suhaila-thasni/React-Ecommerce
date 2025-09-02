


import React, { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CartContext } from '../../Context/CartContext';

export default function Productdetails() {
  const { ProductId } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);   
  const navigate = useNavigate();                  

  function loadProductById() {
    fetch('https://fakestoreapi.com/products/' + ProductId)
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch(error => console.log(error));
  }

  useEffect(() => {
    if (ProductId) {
      loadProductById();
    }
  }, [ProductId]);

  if (!product) {
    return <h3 style={{ marginTop: "80px" }}>Loading product...</h3>;
  }

  const handleAddToCart = () => {
    addToCart(product);   
    navigate("/cart");    
  };

  return (
    <div style={{ marginTop: "80px", backgroundColor: "white" }} className="container my-8">
      <div className="card p-4 shadow-sm">
        <div className="row g-4 align-items-center">
          
          <div className="col-md-5 text-center">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: "350px", objectFit: "contain" }}
            />
          </div>

          <div className="col-md-7 d-flex flex-column">
            <h2 className="card-title">{product.title}</h2>
            <h4 className="mb-2"><strong>Price:</strong> ${product.price}</h4>
            <h5 className="mb-3"><strong>Rating:</strong> {product.rating?.rate} ⭐ ({product.rating?.count})</h5>

            <div className="mb-3">
              <h6><strong>Category:</strong> {product.category}</h6>
              <p>{product.description}</p>
            </div>

            <button onClick={handleAddToCart} className="btn btn-primary mt-auto w-50">
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}












