import React from "react"

const Footer = ({year})=>{
    return(
        <footer style={{
      textAlign: "center",
      padding: "10px 0",
      backgroundColor: "#cc6d8dff",
      marginTop: "20px",
      fontFamily: "Arial, sans-serif"
     }}>
        © {year} MyWebsite
     </footer>
    );
      
};
export default Footer;