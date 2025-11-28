import React, { useState } from "react";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("profile")}>Profile</button>
      </div>

      {page === "home" && <HomePage />}
      {page === "profile" && <ProfilePage />}
    </div>
  );
}
