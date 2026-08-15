import React, { useMemo, useRef } from "react";
import { Outlet, useSearchParams } from "react-router-dom";
import { destinations, hotels } from "../data/data";
import HotelCard from "../components/HotelCard";
import SearchBar from "../components/SearchBar";

export default function Hotels() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchRef = useRef(null);
  const search = searchParams.get("search") || "";
  const location = searchParams.get("location") || "all";
  const sort = searchParams.get("sort") || "recommended";

  const filtered = useMemo(() => {
    const result = hotels.filter((hotel) => {
      const destination = destinations.find((d) => d.id === hotel.destinationId);
      const matchesSearch = `${hotel.name} ${hotel.location} ${hotel.category}`
        .toLowerCase().includes(search.toLowerCase());
      const matchesLocation = location === "all" || hotel.destinationId === location;
      return matchesSearch && matchesLocation && destination;
    });

    return [...result].sort((a, b) => {
      if (sort === "priceLow") return a.price - b.price;
      if (sort === "priceHigh") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return b.rating - a.rating;
    });
  }, [search, location, sort]);

  const update = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== "all" && value !== "recommended") next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">COMFORTABLE STAYS</span>
          <h1>Find your perfect hotel</h1>
          <p>Compare stays by location, price and rating.</p>
        </div>

        <div className="filters hotel-filters">
          <SearchBar
            value={search}
            onChange={(e) => update("search", e.target.value)}
            placeholder="Search hotels..."
            ariaLabel="Search hotels"
            inputRef={searchRef}
            onSubmit={(e) => e.preventDefault()}
          />

          <select value={location} onChange={(e) => update("location", e.target.value)}>
            <option value="all">All destinations</option>
            {destinations.map((d) => <option value={d.id} key={d.id}>{d.name}</option>)}
          </select>

          <select value={sort} onChange={(e) => update("sort", e.target.value)}>
            <option value="recommended">Recommended</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        <p className="results-count">{filtered.length} hotel{filtered.length !== 1 ? "s" : ""} found</p>

        <div className="grid-3">
          {filtered.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state"><h3>No hotels found</h3><p>Try changing your search or filters.</p></div>
        )}

        <Outlet />
      </div>
    </section>
  );
}