import {
  Link,
  useParams,
} from "react-router-dom";

import destinations from "../data/destinations";

export default function DestinationDetails() {
  const { id } = useParams();

  const destination = destinations.find(
    (item) => item.id === Number(id)
  );

  if (!destination) {
    return (
      <section className="not-found">
        <div>
          <div className="not-found-icon">
            🌍
          </div>

          <h1>Destination Not Found</h1>

          <p>
            Sorry, we couldn't find the destination
            you're looking for.
          </p>

          <Link
            to="/destinations"
            className="btn"
          >
            ← Back to Destinations
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="details-page">
      <div className="details-image-wrapper">
        <img
          src={destination.image}
          alt={destination.name}
        />

        <span className="details-badge">
          {destination.category}
        </span>
      </div>

      <div className="details-content">
        <Link
          to="/destinations"
          className="back-link"
        >
          ← Back to Destinations
        </Link>

        <span className="country-label">
          📍 {destination.country}
        </span>

        <h1>{destination.name}</h1>

        <p className="details-description">
          {destination.description}
        </p>

        <div className="details-info">
          <div>
            <span>Duration</span>
            <strong>
              {destination.duration}
            </strong>
          </div>

          <div>
            <span>Category</span>
            <strong>
              {destination.category}
            </strong>
          </div>
        </div>

        <div className="details-price">
          <span>Starting from</span>

          <h2>
            ₹{destination.price.toLocaleString("en-IN")}
          </h2>
        </div>

        <Link
          to={`/booking?destination=${encodeURIComponent(
            destination.name
          )}`}
          className="btn details-btn"
        >
          Book This Trip →
        </Link>
      </div>
    </section>
  );
}