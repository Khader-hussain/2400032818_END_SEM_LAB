import React from "react";

export default function Card({ children, bg = "#fff", padding = "20px", border = "1px solid #ddd" }) {
  return (
    <div
      style={{
        backgroundColor: bg,
        padding: padding,
        border: border,
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        margin: "20px 0"
      }}
    >
      {children}
    </div>
  );
}
