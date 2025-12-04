


import React from 'react'
import './Navbar.css'
import flipslogo from '../Images/flipslogo.svg'
import login from '../Images/login.webp'
import cart from '../Images/cart.jpg'
import seller from '../Images/seller.webp'
import dots from '../Images/dots.jpg'
import { NavLink } from 'react-router-dom';






export default function Navbar() {
  return (

       <div>
    
      <header className="header">
        <div className="logo">
          <img src={flipslogo}  alt="logo" width="200px" height="85px" style={{ position: "relative", right: "70px" }} />
        </div>
        

        <div
          className="icons"
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
        >
          <NavLink to="/" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "80px" }}>Home</NavLink>
          <NavLink to="/productlist" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "60px" }}>Productlist</NavLink>
          <NavLink to="/aboutus" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "40px" }}>Aboutus</NavLink>
          <NavLink to="/contactus" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", right: "20px" }}>Contactus</NavLink>

          <input
          type="text"
          className="searchbar"
          placeholder="SEARCH FOR PRODUCTS, BRANDS AND MORE"
        />


          <img src={login} alt="login" width="30px" />
          <NavLink to="/login" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", left: "5px" }}>Login</NavLink>

          <img src={cart} alt="cart" width="30px" />
          <NavLink to="/cart" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", left: "5px" }}>Cart</NavLink>

          <img src={seller} alt="seller" width="30px" />
          <NavLink to="/seller" style={{ color: "black", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", left: "5px" }}>Become a Seller</NavLink>

          <img src={dots} alt="dot" width="30px" style={{position: "relative", left: "10px"}} />
        </div>
      </header>
    

        
    </div>  
  )
}

