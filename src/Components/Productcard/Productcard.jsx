

import React from "react";

export default function Productcard({product}) {

      const ratingValue = Math.round(product.rating?.rate || 0);

  return (
    <>
    <div style={{padding:10, borderRadius:100
    }}>
    <center>

      <div className="card-body" >{product.id}</div>
      <div>
        <img src={product.image} alt={product.title} height={150} />
      </div>
      <div>
        <h4 className="product-title">{product.title}</h4>
      </div>


<div>Rating: {product.rating?.rate} / 5</div>
                <div style={{ fontSize: "20px", color: "#ff9900" }}>
                    {[...Array(5)].map((_, index) => (
                        <span key={index}>
                            {index < ratingValue ? "★" : "☆"}
                        </span>
                    ))}
                    <span style={{ fontSize: "14px", color: "blue" }}>
                        ({product.rating?.count} reviews)
                    </span>
                    </div>


      <div > ₹{product.price} <span className="text-muted">(₹599/count)</span>
      </div>
      <div >{product.category}</div>
      <button className="btn amzn-cart-btn bg-warning">Buy now</button>
      </center>
      </div>
    </>
  );
}



