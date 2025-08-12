import React from 'react'
import './Header.css'
import flipslogo from '../../Images/flipslogo.svg'
import login from '../../Images/login.webp'
import cart from '../../Images/cart.jpg'
import seller from '../../Images/seller.webp'
import dots from '../../Images/dots.jpg'






export default function Header() {
  return (

       <div>
    
      <header className="header">
        <div className="logo">
          <img src={flipslogo} alt="logo" width="200px" height="85px" />
        </div>

        <input
          type="text"
          className="searchbar"
          placeholder="SEARCH FOR PRODUCTS, BRANDS AND MORE"
        />

        <div
          className="icons"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <img src={login} alt="login" width="30px" />
          <a href="/login" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px" }}>Login</a>

          <img src={cart} alt="cart" width="30px" />
          <a href="/cart" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px" }}>Cart</a>

          <img src={seller} alt="seller" width="30px" />
          <a href="/seller" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px" }}>Become a Seller</a>

          <img src={dots} alt="dot" width="30px" />
        </div>
      </header>
    

        
    </div>  
  )
}
