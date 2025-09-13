import React from "react";

function Cart({ name, price, image }) {
  return (
    <div style={{
      border: "1px solid black",
      padding: "10px",
      width: "200px",
      borderRadius: "8px",
      textAlign: "center",
      boxShadow: "2px 2px 5px rgba(10, 10, 10, 0.2)"
    }}>
      <img 
        src={image} 
        alt={name} 
        style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px" }} 
      />
      <h3>{name}</h3>
      <p>Price: Rs{price}</p>
    </div>
  );
}

export default Cart;
