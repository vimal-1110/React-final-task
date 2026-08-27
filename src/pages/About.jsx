export default function About() {
  return (
    <section className="page">
      <div className="page-header">
        <span className="page-eyebrow">
          ABOUT US
        </span>

        <h1>About TripCrafters</h1>

        
      </div>

      <div className="about-grid">
        <div>
          <h2>Who We Are</h2>

          <p>
            TripCrafters is a travel platform that
            helps you discover beautiful destinations
            and plan unforgettable trips with ease.
          </p>

          <p>
            From affordable packages to exciting
            experiences, we make travel simple and
            enjoyable.
          </p>
        </div>

        <div className="stats">
          <div>
            <strong>100+</strong>
            <span>Destinations</span>
          </div>

          <div>
            <strong>5k+</strong>
            <span>Travelers</span>
          </div>

          <div>
            <strong>24/7</strong>
            <span>Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}