import React from "react";
import { Link } from "react-router-dom";

export default function HotelCard({ hotel }) {
  return (
    <article className="card hotel-card">
      <img src={hotel.image} alt={hotel.name} />
      <div className="card-body">
        <div className="card-topline">
          <span className="tag">{hotel.category}</span>
          <span className="rating">★ {hotel.rating}</span>
        </div>
        <h3>{hotel.name}</h3>
        <p>📍 {hotel.location}</p>
        <div className="amenities">
          {hotel.amenities.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
        </div>
        <div className="card-meta">
          <strong>₹{hotel.price.toLocaleString("en-IN")} / night</strong>
          <Link className="text-link" to={`/hotels/${hotel.id}`}>View details →</Link>
        </div>
      </div>
    </article>
  );
}