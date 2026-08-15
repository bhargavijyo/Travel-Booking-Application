import React from "react";

export default function ErrorMessage({ message = "Something went wrong." }) {
  return <div className="status-box error-box">
    <strong>Unable to load data</strong>
    <p>{message}</p>
  </div>;
}