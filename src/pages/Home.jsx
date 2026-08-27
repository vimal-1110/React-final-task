import { useRef, useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";

import destinations from "../data/destinations";
import DestinationCard from "../components/DestinationCard";

export default function Home() {
  const [search, setSearch] = useState("");

  const inputRef = useRef(null);
  const navigate = useNavigate();

  const popularDestinations =
    destinations.slice(0, 3);

  function handleSearch(event) {
    event.preventDefault();

    const value = search.trim();

    if (!value) {
      inputRef.current?.focus();
      return;
    }

    navigate(
      `/destinations?search=${encodeURIComponent(
        value
      )}`
    );
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <span className="small-title">
              DISCOVER THE WORLD
            </span>

            <h1>
              Your Journey
              <br />
              Begins Here
            </h1>

            <p>
              Find amazing destinations, affordable
              packages, and unforgettable travel
              experiences.
            </p>

            <form
              className="search-box"
              onSubmit={handleSearch}
            >
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Where do you want to go?"
              />

              <button type="submit">
                🔍︎ Search
              </button>
            </form>

            <Link
              to="/destinations"
              className="hero-btn"
            >
              Explore Destinations →
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="section-heading">
          <span>EXPLORE</span>

          <h2>Popular Destinations</h2>

          <p>
            Discover some of our most loved
            destinations around the world.
          </p>
        </div>

        <div className="destination-grid">
          {popularDestinations.map(
            (destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            )
          )}
        </div>

        <div className="center-button">
          <Link to="/destinations" className="btns">
            View All Destinations →
          </Link>
        </div>
      </section>
    </main>
  );
}