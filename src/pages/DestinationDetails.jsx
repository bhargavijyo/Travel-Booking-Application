import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { destinations, hotels } from "../data/data";
import useFetch from "../hooks/useFetch";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import HotelCard from "../components/HotelCard";

export default function DestinationDetails() {
  const { destinationId } = useParams();
  const navigate = useNavigate();
  const destination = destinations.find((item) => item.id === destinationId);

  const weatherUrl = destination
    ? `https://api.open-meteo.com/v1/forecast?latitude=${destination.coordinates.lat}&longitude=${destination.coordinates.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`
    : null;

  const { data, loading, error } = useFetch(weatherUrl);

  if (!destination) {
    return <div className="inline-page"><h2>Destination not found</h2><Link className="btn btn-primary" to="/destinations">Back to destinations</Link></div>;
  }

  const relatedHotels = hotels.filter((hotel) => hotel.destinationId === destination.id);

  return (
    <div className="detail-page">
      <div className="container">
        <button className="back-button" onClick={() => navigate("/destinations")}>← Back to destinations</button>

        <div className="detail-hero">
          <img src={destination.image} alt={destination.name} />
          <div className="detail-hero-content">
            <span className="tag">{destination.category}</span>
            <h1>{destination.name}</h1>
            <p>{destination.description}</p>
            <div className="detail-stats">
              <span>★ {destination.rating} rating</span>
              <span>⏱ {destination.days}</span>
              <span>₹{destination.priceFrom.toLocaleString("en-IN")} from</span>
            </div>
            <Link className="btn btn-primary" to={`/booking?destination=${destination.id}`}>Plan this trip</Link>
          </div>
        </div>

        <div className="detail-grid">
          <div className="content-card">
            <span className="eyebrow">DON'T MISS</span>
            <h2>Top attractions</h2>
            <div className="attraction-list">
              {destination.attractions.map((attraction) => <div key={attraction}>✓ {attraction}</div>)}
            </div>
            <h3>Best time to visit</h3>
            <p>{destination.bestTime}</p>
          </div>

          <div className="content-card weather-card">
            <span className="eyebrow">LIVE API DATA</span>
            <h2>Current weather</h2>
            {loading && <Loading text="Fetching live weather..." />}
            {error && <ErrorMessage message={error} />}
            {data && (
              <div className="weather-info">
                <strong>{Math.round(data.current.temperature_2m)}°C</strong>
                <span>Humidity: {data.current.relative_humidity_2m}%</span>
                <span>Wind: {data.current.wind_speed_10m} km/h</span>
              </div>
            )}
            <p className="api-note">Weather data is fetched from the Open-Meteo API.</p>
          </div>
        </div>

        <div className="section-heading compact-heading">
          <div><span className="eyebrow">WHERE TO STAY</span><h2>Hotels in {destination.name}</h2></div>
          <Link className="text-link" to={`/hotels?location=${destination.id}`}>View all hotels →</Link>
        </div>
        <div className="grid-3">
          {relatedHotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
        </div>
      </div>
    </div>
  );
}