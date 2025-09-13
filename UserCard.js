import React from "react"

const UserCard = (props)=>{
    return(
        <div style={{
      border: "2px solid #333",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "250px",
      backgroundColor: "#f9aae2ff"
    }}>
        
        
            <h1>Name:{props.name}</h1>
            <h2>Age:{props.age}</h2>
            <h3>Email:{props.email}</h3>
        </div>
        
    );
}
export default UserCard;