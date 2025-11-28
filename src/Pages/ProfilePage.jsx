import React from "react";
import Button from "../components/Button";
import Card from "../components/Card";

export default function ProfilePage() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Profile Page</h2>

      <Card bg="#222" padding="25px" border="none">
        <h3 style={{ color: "white" }}>User Profile</h3>
        <p style={{ color: "#ccc" }}>This is a dark-themed profile card.</p>

        <Button
          text="Edit Profile"
          bgColor="#ff5722"
          padding="12px 25px"
        />
      </Card>
    </div>
  );
}
