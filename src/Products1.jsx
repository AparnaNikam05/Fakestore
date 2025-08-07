import React from "react";

const Products = [
  { name: "laptop", price: 225 },
  { name: "mobile", price: 200 },
  { name: "pods", price: 250 },
];

function Products1() {
  return (
    <div>
      
      {Products.map((p, index) => (
        <div key={index}>
          <p>Name:{p.name}</p>
          <p>Price:{p.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Products1;
