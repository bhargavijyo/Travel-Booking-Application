import React from "react";
import { useNavigate } from "react-router-dom";
import { useBookings } from "../context/BookingContext";

export default function MyBookings() {
  const navigate = useNavigate();
  const { bookings, cancelBooking } = useBookings();

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">YOUR TRIPS</span>
          <h1>My bookings</h1>
          <p>View and manage your TravelGo bookings.</p>
        </div>

        {bookings.length === 0 ? (
          <div className="empty-state large-empty">
            <div className="empty-icon">🧳</div>
            <h2>No bookings yet</h2>
            <p>Start exploring and book your first trip.</p>
            <button className="btn btn-primary" onClick={() => navigate("/destinations")}>Explore Destinations</button>
          </div>
        ) : (
          <div className="booking-list">
            {bookings.map((booking) => (
              <article className="booking-card" key={booking.id}>
                <div>
                  <span className={`status ${booking.status.toLowerCase()}`}>{booking.status}</span>
                  <h2>{booking.destinationName}</h2>
                  <p><strong>{booking.hotelName}</strong> · {booking.room}</p>
                  <p>{booking.checkIn} → {booking.checkOut} · {booking.guests} guest(s)</p>
                  <small>Booking ID: {booking.id} · Created: {booking.createdAt}</small>
                </div>
                {booking.status === "Confirmed" && (
                  <button className="btn btn-danger" onClick={() => cancelBooking(booking.id)}>Cancel Booking</button>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}