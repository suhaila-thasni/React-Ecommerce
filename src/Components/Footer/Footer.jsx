import React from 'react'
import './Footer.css'
import visa from '../../Images/visa.webp';
import youtube from '../../Images/youtube.svg'
import insta from '../../Images/insta.svg'
import facebook from '../../Images/facebook.svg'
import { NavLink } from 'react-router-dom';


export default function Footer() {
  return (
    <div>



<footer className="flipkartfooter">
  <div className="footertop">
    <div className="footercolumn">
      <h4>ABOUT</h4>
      <ul>
         <NavLink to="/contactus" style={{ color: "white", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", left: "10px" }}>Contact Us</NavLink><br></br>
        
        <NavLink to="/aboutus" style={{ color: "white", textDecoration: "none", fontSize: "large", marginRight: "20px", position: "relative", left: "10px" }}>About Us</NavLink>
        
        <li>Careers</li>
        <li>Flipkart Stories</li>
        <li>Press</li>
        <li>Corporate Information</li>
      </ul>
    </div>
    <div className="footercolumn">
      <h4>GROUP COMPANIES</h4>
      <ul>
        <li>Myntra</li>
        <li>Cleartrip</li>
        <li>Shopsy</li>
      </ul>
    </div>
    <div className="footercolumn">
      <h4>HELP</h4>
      <ul>
        <li>Payments</li>
        <li>Shipping</li>
        <li>Cancellation & Returns</li>
        <li>FAQ</li>
      </ul>
    </div>
    <div className="footercolumn">
      <h4>CONSUMER POLICY</h4>
      <ul>
        <li>Cancellation & Returns</li>
        <li>Terms Of Use</li>
        <li>Security</li>
        <li>Privacy</li>
        <li>Sitemap</li>
        <li>Grievance Redressal</li>
        <li>EPR Compliance</li>
      </ul>
    </div>
    <div className="footercolumn address">
      <h4>Mail Us:</h4>
      <p>Flipkart Internet Private Limited,<br/>
        Buildings Alyssa, Begonia &<br/>
        Clove Embassy Tech Village,<br/>
        Outer Ring Road, Devarabeesanahalli Village,<br/>
        Bengaluru, 560103,<br/>
        Karnataka, India</p>

      <h4>Social:</h4>
      <div className="socialicons">
        <span><img src={facebook} alt="facebook"/></span>
        <span><img src={insta} alt="twitter"/></span>
        <span><img src={youtube} alt="youtube"/></span>

      </div>
    </div>
    <div className="footercolumn address">
      <h4>Registered Office Address:</h4>
      <p>Flipkart Internet Private Limited,<br/>
        Buildings Alyssa, Begonia &<br/>
        Clove Embassy Tech Village,<br/>
        Outer Ring Road, Devarabeesanahalli Village,<br/>
        Bengaluru, 560103,<br/>
        Karnataka, India<br/><br/>
        CIN : U51109KA2012PTC066107<br/>
        Telephone: <a href="tel:044-45614700">044-45614700</a> /
        <a href="tel:044-67415800">044-67415800</a>
      </p>
    </div>
  </div>

  <div className="footerbottom">
    <div>🛒 Become a Seller</div>
    <div>📢 Advertise</div>
    <div>🎁 Gift Cards</div>
    <div>❓ Help Center</div>
    <div>© 2007-2025 Flipkart.com</div>
    <img src={visa} alt="iconss" height="30px" style={{objectFit:"contain"}} />
  </div>
</footer>




    </div>
    
  )
}
