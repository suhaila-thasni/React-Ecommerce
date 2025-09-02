
import './App.css';

import { useState,createContext} from 'react';

import {  Routes, Route } from "react-router-dom";  



import 'bootstrap/dist/css/bootstrap.min.css';





import Navbar from './Navbar/Navbar';
import Contactus from './Components/Contactus/Contactus';
import Home from './Components/Home/Home';
import Aboutus from './Components/Aboutus/Aboutus';
import Productlist from './Components/Productlist/Productlist'
import Cart from './Components/Cart/Cart'
import Productdetails from './Components/Productdetails/Productdetails'
import Footer from './Components/Footer/Footer'







function App() {
  return ( 
     
    <>
      
  <Navbar/>
<Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/productlist" element={<Productlist/>}/>
  <Route path="/aboutus" element={<Aboutus/>}/>
  <Route path="/contactus" element={<Contactus/>}/>
    <Route path='/cart' element={<Cart/>}/>
    <Route path="/productdetails" element={<Productdetails/>}/>
        <Route path="/product/:ProductId" element={<Productdetails />} />


    

</Routes>
<Footer/>





 </>

  );
}
export default App;





