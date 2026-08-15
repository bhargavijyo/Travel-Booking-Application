import React, { useMemo, useRef } from "react";
import { Outlet, useSearchParams } from "react-router-dom";
import { categories, destinations } from "../data/data";
import DestinationCard from "../components/DestinationCard";
import SearchBar from "../components/SearchBar";

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchRef = useRef(null);
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "All";

  const filtered = useMemo(() => {
    return destinations.filter((item) => {
      const matchesSearch = `${item.name} ${item.country} ${item.category}`
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory = category === "All" || item.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const updateSearch = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== "All") next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-header">
          <span className="eyebrow">EXPLORE INDIA</span>
          <h1>Find your next destination</h1>
          <p>Search, filter and discover places that fit your travel style.</p>
        </div>

        <div className="filters">
          <SearchBar
            value={search}
            onChange={(e) => updateSearch("search", e.target.value)}
            placeholder="Search Goa, Kerala..."
            ariaLabel="Search destinations"
            inputRef={searchRef}
            onSubmit={(e) => e.preventDefault()}
          />
          <select value={category} onChange={(e) => updateSearch("category", e.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <p className="results-count">{filtered.length} destination{filtered.length !== 1 ? "s" : ""} found</p>

        <div className="grid-3">
          {filtered.map((destination) => <DestinationCard key={destination.id} destination={destination} />)}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state"><h3>No destinations found</h3><p>Try a different search or category.</p></div>
        )}

        <Outlet />
      </div>
    </section>
  );
}