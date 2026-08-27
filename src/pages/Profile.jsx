import { Link } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

export default function Profile() {
  const { state, dispatch } = useBooking();

  function cancelBooking(bookingId) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) {
      return;
    }

    dispatch({
      type: "REMOVE_BOOKING",
      payload: bookingId,
    });
  }

  return (
    <section className="page">
      <div className="page-header">
        <span className="page-eyebrow">
          MY ACCOUNT
        </span>

        <h1>My Profile</h1>

        
      </div>

      <div className="profile-card">
        <div className="avatar">
          <div className="avatar-circle">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNFgmn1hf6fqeA9zgq6qMACqX50slCQHPpBtE8hd-WNw&s=10 "width={90} alt="" />
          </div>
        </div>

        <h2>Travel Explorer</h2>

        <p>traveler@tripcrafters.com</p>

        <div className="profile-stat">
          <strong>
            {state.bookings.length}
          </strong>

          <span>Total Bookings</span>
        </div>
      </div>

      <div className="booking-section-header">
        <div>
          <span className="content-label">
            TRAVEL HISTORY
          </span>

          <h2>My Bookings</h2>
        </div>

        <Link
          to="/destinations"
          className="btn"
        >
          + Plan New Trip
        </Link>
      </div>

      {state.bookings.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">
          ⛱️
          </div>

          <h3>No bookings yet</h3>

          <p>
            Your confirmed trips will appear here.
          </p>

          <Link
            to="/destinations"
            className="btn"
          >
            Explore Destinations
          </Link>
        </div>
      ) : (
        <div className="booking-list">
          {state.bookings.map((booking) => (
            <div
              className="booking-card"
              key={booking.bookingId}
            >
              <div className="booking-card-top">
                <span className="confirmed">
                  ✓ Confirmed
                </span>

                <span>
                  #
                  {booking.bookingId
                    .toString()
                    .slice(-5)}
                </span>
              </div>

              <h3>{booking.destination}</h3>

              <div className="booking-detail">
                <span>👤</span>

                <div>
                  <small>Traveler</small>
                  <strong>
                    {booking.name}
                  </strong>
                </div>
              </div>

              <div className="booking-detail">
                <span>📧</span>

                <div>
                  <small>Email</small>
                  <strong>
                    {booking.email}
                  </strong>
                </div>
              </div>

              <div className="booking-detail">
                <span>📅</span>

                <div>
                  <small>Travel Date</small>
                  <strong>
                    {booking.date}
                  </strong>
                </div>
              </div>

              <div className="booking-detail">
                <span>👥</span>

                <div>
                  <small>Guests</small>
                  <strong>
                    {booking.guests} Guest(s)
                  </strong>
                </div>
              </div>

              <button
                className="cancel-btn"
                type="button"
                onClick={() =>
                  cancelBooking(
                    booking.bookingId
                  )
                }
              >
                Cancel Booking
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}