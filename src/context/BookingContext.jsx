import {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

const BookingContext = createContext(null);

function getInitialBookings() {
  try {
    const savedBookings = localStorage.getItem(
      "tripcrafters_bookings"
    );

    if (!savedBookings) {
      return [];
    }

    const parsedBookings = JSON.parse(savedBookings);

    return Array.isArray(parsedBookings)
      ? parsedBookings
      : [];
  } catch {
    return [];
  }
}

const initialState = {
  bookings: getInitialBookings(),
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_BOOKING":
      return {
        ...state,
        bookings: [
          ...state.bookings,
          {
            ...action.payload,
            bookingId: Date.now(),
          },
        ],
      };

    case "REMOVE_BOOKING":
      return {
        ...state,
        bookings: state.bookings.filter(
          (booking) =>
            booking.bookingId !== action.payload
        ),
      };

    default:
      return state;
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(() => {
    localStorage.setItem(
      "tripcrafters_bookings",
      JSON.stringify(state.bookings)
    );
  }, [state.bookings]);

  return (
    <BookingContext.Provider
      value={{
        state,
        dispatch,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error(
      "useBooking must be used inside BookingProvider"
    );
  }

  return context;
}