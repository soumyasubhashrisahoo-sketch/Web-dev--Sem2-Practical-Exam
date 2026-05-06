import React from "react";
import LikeButton from "./components/LikeButton";
import UsersList from "./components/UsersList";

function App() {
  return (
    <div className="container">
      <h1>User App</h1>

      <LikeButton />

      <UsersList />
    </div>
  );
}

export default App;