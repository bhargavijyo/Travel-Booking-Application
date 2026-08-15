import React from "react";

export default function About() {
  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">ABOUT TRAVELGO</span>
          <h1>Travel should feel exciting, not complicated.</h1>
          <p>TravelGo is a demonstration travel booking application built to showcase modern React development practices.</p>
        </div>

        <div className="about-grid">
          <div className="content-card">
            <span className="feature-icon">🌍</span>
            <h2>Our mission</h2>
            <p>Make discovering destinations and planning trips simple through thoughtful design, useful information and a smooth booking flow.</p>
          </div>
          <div className="content-card">
            <span className="feature-icon">⚛️</span>
            <h2>Built with React</h2>
            <p>The project demonstrates reusable components, hooks, routing, API integration, forms, validation, context and reducer-based state management.</p>
          </div>
          <div className="content-card">
            <span className="feature-icon">💡</span>
            <h2>Learning project</h2>
            <p>This application is designed for educational purposes. Booking information is stored locally in the browser and no real payment is processed.</p>
          </div>
        </div>
      </div>
    </section>
  );
}