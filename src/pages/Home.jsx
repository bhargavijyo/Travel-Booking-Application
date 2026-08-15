import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { destinations, hotels } from "../data/data";
import DestinationCard from "../components/DestinationCard";
import HotelCard from "../components/HotelCard";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const [search, setSearch] = useState("");

  const submitSearch = (e) => {
    e.preventDefault();
    const value = search.trim();
    if (!value) {
      searchRef.current?.focus();
      navigate("/destinations");
      return;
    }
    navigate(`/destinations?search=${encodeURIComponent(value)}`);
  };

  return (
    <>
      <section className="hero">
        <div className="hero-overlay">
          <div className="container hero-content">
            <span className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</span>
            <h1>Travel far.<br /><span>Live fully.</span></h1>
            <p>Discover beautiful destinations, comfortable hotels and unforgettable experiences with TravelGo.</p>
            <div className="hero-search">
              <SearchBar
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Where do you want to go?"
                ariaLabel="Search destination"
                inputRef={searchRef}
                onSubmit={submitSearch}
              />
              <button className="btn btn-primary" type="button" onClick={submitSearch}>Search</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">WANDER MORE</span><h2>Popular destinations</h2></div>
            <button className="text-link" onClick={() => navigate("/destinations")}>View all →</button>
          </div>
          <div className="grid-3">
            {destinations.slice(0, 3).map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">STAY COMFORTABLY</span><h2>Featured stays</h2></div>
            <button className="text-link" onClick={() => navigate("/hotels")}>Browse hotels →</button>
          </div>
          <div className="grid-3">
            {hotels.slice(0, 3).map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container feature-strip">
          <div><span className="feature-icon">🌍</span><h3>Curated destinations</h3><p>Hand-picked places for every kind of traveler.</p></div>
          <div><span className="feature-icon">🏨</span><h3>Comfortable stays</h3><p>Choose hotels that match your style and budget.</p></div>
          <div><span className="feature-icon">💛</span><h3>Simple booking</h3><p>Book your next trip with a clean, easy experience.</p></div>
        </div>
      </section>
    </>
  );
}