import React from "react"
const Course = ({ title, duration }) => {
  return (
    <div style={{
      border: "1px solid black",
      padding: "12px",
      borderRadius: "10px",
      width: "300px",
      margin: "10px auto",
      fontFamily: "Arial, sans-serif",
      textAlign: "center"
    }}>
      <h3 style={{ margin: "5px 0" }}>{title}</h3>
      <p style={{ margin: "5px 0", color: "deeppink" }}>Duration: {duration}</p>
    </div>
  );
};

export default Course;