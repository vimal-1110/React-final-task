import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { useBooking } from "../context/BookingContext";
import destinations from "../data/destinations";

export default function Booking() {
  const { dispatch } = useBooking();
  const [searchParams] = useSearchParams();

  const selectedDestination =
    searchParams.get("destination") || "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    destination: selectedDestination,
    date: "",
    guests: "1",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
    } else if (form.name.trim().length < 3) {
      newErrors.name =
        "Name must contain at least 3 characters.";
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(form.email.trim())) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    if (!form.destination) {
      newErrors.destination =
        "Please select a destination.";
    }

    if (!form.date) {
      newErrors.date =
        "Please select your travel date.";
    } else {
      const selectedDate = new Date(
        `${form.date}T00:00:00`
      );

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.date =
          "Travel date cannot be in the past.";
      }
    }

    const guests = Number(form.guests);

    if (!guests || guests < 1) {
      newErrors.guests =
        "At least 1 guest is required.";
    }

    if (guests > 20) {
      newErrors.guests =
        "Maximum 20 guests are allowed.";
    }

    return newErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSuccess(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    dispatch({
      type: "ADD_BOOKING",
      payload: {
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        guests: Number(form.guests),
      },
    });

    setErrors({});
    setSuccess(true);

    setForm({
      name: "",
      email: "",
      destination: "",
      date: "",
      guests: "1",
    });
  }

  const minDate = new Date()
    .toISOString()
    .split("T")[0];

  return (
    <section className="page">
      <div className="page-header">
        <span className="page-eyebrow">
          START YOUR JOURNEY
        </span>

        <h1>Book Your Trip</h1>

       
      </div>

      {success && (
        <div className="success">
          <div>
            <strong>
              Booking submitted successfully!
            </strong>

            <p>
              Your trip has been added to your
              booking profile.
            </p>
          </div>

          <Link to="/profile">
            View My Bookings →
          </Link>
        </div>
      )}

      <form
        className="booking-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-title">
          <h2>Travel Details</h2>

          <p>
            Please provide your details carefully.
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="name">
            Full Name
          </label>

          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your full name"
          />

          {errors.name && (
            <small>{errors.name}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />

          {errors.email && (
            <small>{errors.email}</small>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="destination">
              Destination
            </label>

            <select
              id="destination"
              name="destination"
              value={form.destination}
              onChange={handleChange}
            >
              <option value="">
                Select destination
              </option>

              {destinations.map((destination) => (
                <option
                  key={destination.id}
                  value={destination.name}
                >
                  {destination.name}
                </option>
              ))}
            </select>

            {errors.destination && (
              <small>
                {errors.destination}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="date">
              Travel Date
            </label>

            <input
              id="date"
              type="date"
              name="date"
              min={minDate}
              value={form.date}
              onChange={handleChange}
            />

            {errors.date && (
              <small>{errors.date}</small>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="guests">
            Number of Guests
          </label>

          <input
            id="guests"
            type="number"
            name="guests"
            min="1"
            max="20"
            value={form.guests}
            onChange={handleChange}
          />

          {errors.guests && (
            <small>{errors.guests}</small>
          )}
        </div>

        <button
          type="submit"
          className="submit-btn"
        >
          Confirm Booking →
        </button>
      </form>
    </section>
  );
}