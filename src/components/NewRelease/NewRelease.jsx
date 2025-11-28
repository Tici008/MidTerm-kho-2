import React, { Children } from "react";
import "./NewRelease.css";

function NewRelease({ children }) {
  return (
    <div className="newRelease-container">
      <h2 className="newRelease-title">New Release</h2>
      <div className="newRelease-movieBox">{children}</div>
    </div>
  );
}

export default NewRelease;
