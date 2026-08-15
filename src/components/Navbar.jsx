import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useBookings } from "../context/BookingContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { bookings } = useBookings();

  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <button className="brand" onClick={() => navigate("/")}>
          <span className="brand-mark">✈</span>
          <span>Travel<span>Go</span></span>
        </button>

        <nav className="nav-menu">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/destinations" className={linkClass}>Destinations</NavLink>
          <NavLink to="/hotels" className={linkClass}>Hotels</NavLink>
          <NavLink to="/bookings" className={linkClass}>My Bookings</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        <button className="nav-cta" onClick={() => navigate("/booking")}>
          Book a Trip
          {bookings.length > 0 && <span className="count-badge">{bookings.length}</span>}
        </button>
      </div>
    </header>
  );
}