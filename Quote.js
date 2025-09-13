import React from "react"

const Quote=({text,author,textColor,authoroColor})=>{
    return(
        <div style = {{
            border: "1px solid black",
            padding:"10px",
            borderRadius:"12px",
            width:"400px",
            margin:"12px auto"
        }}>
            <p style={{color:textColor,fontStyle:"italic"}}>
            {text}</p>
            <p style={{ textAlign: "right", fontWeight: "bold", color: authoroColor}}>
        - {author} </p>

        </div>
    )
}
export default Quote;
