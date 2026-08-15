import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { hotels } from "../data/data";

export default function HotelDetails() {
  const { hotelId } = useParams();
  const navigate = useNavigate();
  const hotel = hotels.find((item) => item.id === hotelId);

  if (!hotel) {
    return <div className="inline-page"><h2>Hotel not found</h2><Link className="btn btn-primary" to="/hotels">Back to hotels</Link></div>;
  }

  return (
    <div className="detail-page">
      <div className="container">
        <button className="back-button" onClick={() => navigate("/hotels")}>← Back to hotels</button>

        <div className="detail-hero">
          <img src={hotel.image} alt={hotel.name} />
          <div className="detail-hero-content">
            <span className="tag">{hotel.category}</span>
            <h1>{hotel.name}</h1>
            <p>📍 {hotel.location}</p>
            <div className="detail-stats">
              <span>★ {hotel.rating}</span>
              <span>From ₹{hotel.price.toLocaleString("en-IN")} / night</span>
            </div>
            <Link className="btn btn-primary" to={`/booking?hotel=${hotel.id}`}>Book this hotel</Link>
          </div>
        </div>

        <div className="detail-grid">
          <div className="content-card">
            <span className="eyebrow">AMENITIES</span>
            <h2>Everything you need</h2>
            <div className="amenity-grid">
              {hotel.amenities.map((item) => <div key={item}>✓ {item}</div>)}
            </div>
          </div>

          <div className="content-card">
            <span className="eyebrow">ROOM TYPES</span>
            <h2>Choose your room</h2>
            <div className="room-list">
              {hotel.rooms.map((room) => <div key={room}><span>{room}</span><span>Available</span></div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}