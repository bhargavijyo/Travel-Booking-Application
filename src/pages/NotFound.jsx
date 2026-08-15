import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section page-section">
      <div className="container empty-state large-empty">
        <div className="empty-icon">🗺️</div>
        <h1>404 - Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="btn btn-primary" to="/">Back to Home</Link>
      </div>
    </section>
  );
}