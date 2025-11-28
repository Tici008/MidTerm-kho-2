import React from "react";
import "./navBar.css";

function NavBar() {
  return (
    <div className="navBar-container">
      <h2 className="navBar-logo">Anonime</h2>
      <p className="navBar-home">Home</p>
      <p className="navBar-list">List anime</p>
      <input
        type="search"
        className="navBar-search"
        placeholder="Search anime or movie"
      />
    </div>
  );
}

export default NavBar;
