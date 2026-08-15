import React from "react";
import { Link } from "react-router-dom";

export default function DestinationCard({ destination }) {
  return (
    <article className="card destination-card">
      <img src={destination.image} alt={destination.name} />
      <div className="card-body">
        <div className="card-topline">
          <span className="tag">{destination.category}</span>
          <span className="rating">★ {destination.rating}</span>
        </div>
        <h3>{destination.name}</h3>
        <p>{destination.description}</p>
        <div className="card-meta">
          <span>⏱ {destination.days}</span>
          <strong>From ₹{destination.priceFrom.toLocaleString("en-IN")}</strong>
        </div>
        <Link className="btn btn-outline full-width" to={`/destinations/${destination.id}`}>
          Explore Destination
        </Link>
      </div>
    </article>
  );
}