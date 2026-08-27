import { Link, NavLink } from "react-router-dom";
import { useBooking } from "../context/BookingContext";

export default function Navbar() {
  const { state } = useBooking();

  const navClass = ({ isActive }) =>
    isActive ? "active" : "";

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        TripCrafters
      </Link>

      <div className="nav-links">
        <NavLink to="/" className={navClass} end>
          Home
        </NavLink>

        <NavLink to="/destinations" className={navClass}>
          Destinations
        </NavLink>

        <NavLink to="/booking" className={navClass}>
          Booking
        </NavLink>

        <NavLink to="/about" className={navClass}>
          About
        </NavLink>

        <NavLink to="/contact" className={navClass}>
          Contact
        </NavLink>

        <NavLink to="/profile" className={navClass}>
          Profile ({state.bookings.length})
        </NavLink>
      </div>
    </nav>
  );
}