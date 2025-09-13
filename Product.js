import React from "react"
const Products = (props)=>{
    return(
        <h3>Product:{props.name} | Price: ${props.price}</h3>
    );
};
export default Products;