import React from "react";

export default function Input({ placeholder, value, onChange, width = "250px", borderColor = "#ccc" }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        width: width,
        padding: "10px",
        borderRadius: "6px",
        border: `1px solid ${borderColor}`,
        fontSize: "16px",
        marginBottom: "10px"
      }}
    />
  );
}
