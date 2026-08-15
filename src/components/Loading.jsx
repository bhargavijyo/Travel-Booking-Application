import React from "react";

export default function Loading({ text = "Loading..." }) {
  return <div className="status-box">
    <div className="spinner"></div>
    <p>{text}</p>
  </div>;
}