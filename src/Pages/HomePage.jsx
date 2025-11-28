import React, { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import Card from "../components/Card";

export default function HomePage() {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h2>Home Page</h2>

      <Card bg="#f9f9f9">
        <h3>Enter Your Name</h3>
        
        <Input
          placeholder="Type here..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          borderColor="#888"
        />

        <Button
          text="Submit"
          bgColor="#4CAF50"
          onClick={() => alert(`Welcome, ${name}!`)}
        />
      </Card>
    </div>
  );
}
