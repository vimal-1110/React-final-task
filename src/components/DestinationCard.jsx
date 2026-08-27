import { Link } from "react-router-dom";

export default function DestinationCard({ destination }) {
  return (
    <article className="destination-card">
      <div className="destination-image">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
        />

        <span className="category-badge">
          {destination.category}
        </span>
      </div>

      <div className="card-content">
        <div className="card-location">
          📍 {destination.country}
        </div>

        <h3>{destination.name}</h3>

        <p className="duration">
          🕒 {destination.duration}
        </p>

        <div className="card-bottom">
          <div>
            <span className="price-label">Starting from</span>

            <h4>
              ₹{destination.price.toLocaleString("en-IN")}
            </h4>
          </div>

          <Link
            className="btn small-btn"
            to={`/destinations/${destination.id}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}