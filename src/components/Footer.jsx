import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">✈ TravelGo</div>
          <p>Explore amazing places, find comfortable stays and create memories that last.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/destinations">Destinations</Link>
          <Link to="/hotels">Hotels</Link>
          <Link to="/bookings">My Bookings</Link>
        </div>
        <div>
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Support</h4>
          <p>Mon-Sat: 9:00 AM - 6:00 PM</p>
          <p>support@travelgo.demo</p>
        </div>
      </div>
      <div className="footer-bottom">© 2026 TravelGo. Educational React project.</div>
    </footer>
  );
}