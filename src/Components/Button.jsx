import React from "react";

export default function Button({ text, onClick, bgColor = "#4CAF50", color = "#fff", padding = "10px 20px" }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: bgColor,
        color: color,
        padding: padding,
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px"
      }}
    >
      {text}
    </button>
  );
}
