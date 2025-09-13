import React from "react";

const BookList = (props) => {
  return (
    <div style={{
      border: "2px solid #333",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px",
      width: "250px",
      backgroundColor: "#f9aae2ff"
    }}>
    
      <h2>📚Book List</h2>
      <ul>
        {props.books.map((book, index) => (
          <li key={index}>{book}</li>
          
        ))}
      </ul>
    </div>
  );
};

export default BookList;
