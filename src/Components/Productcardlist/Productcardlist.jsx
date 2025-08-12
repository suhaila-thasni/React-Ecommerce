








import React from "react";
import Productcard from "../Productcard/Productcard";


export default function Productcardlist( {product} ) {

  return (
    <div className="card" style={{ width: 300}}>
      <Productcard product={product} />
            

    </div>
  );
}









