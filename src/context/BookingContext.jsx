import React, { createContext, useContext, useEffect, useReducer } from "react";

const BookingContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "ADD_BOOKING":
      return { ...state, bookings: [action.payload, ...state.bookings] };

    case "CANCEL_BOOKING":
      return {
        ...state,
        bookings: state.bookings.map((booking) =>
          booking.id === action.payload
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      };

    default:
      return state;
  }
}

function getInitialState() {
  try {
    const saved = localStorage.getItem("travelgo-bookings");
    return { bookings: saved ? JSON.parse(saved) : [] };
  } catch {
    return { bookings: [] };
  }
}

export function BookingProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, getInitialState);

  useEffect(() => {
    localStorage.setItem("travelgo-bookings", JSON.stringify(state.bookings));
  }, [state.bookings]);

  const addBooking = (booking) => dispatch({ type: "ADD_BOOKING", payload: booking });
  const cancelBooking = (id) => dispatch({ type: "CANCEL_BOOKING", payload: id });

  return (
    <BookingContext.Provider value={{ bookings: state.bookings, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBookings must be used inside BookingProvider");
  return context;
}