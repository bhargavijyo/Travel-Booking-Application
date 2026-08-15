import React, { useId, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { destinations, hotels } from "../data/data";
import { useBookings } from "../context/BookingContext";

function makeBookingId() {
  return `TG${Date.now().toString().slice(-6)}`;
}

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addBooking } = useBookings();
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const destinationId = useId();
  const hotelId = useId();
  const checkInId = useId();
  const checkOutId = useId();
  const guestsId = useId();
  const roomId = useId();
  const formRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: searchParams.get("destination") || "",
    hotel: searchParams.get("hotel") || "",
    checkIn: "",
    checkOut: "",
    guests: "1",
    room: "",
    notes: ""
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);

  const selectedDestination = destinations.find((d) => d.id === form.destination);
  const availableHotels = hotels.filter((h) => !form.destination || h.destinationId === form.destination);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email.";
    if (!/^\d{10}$/.test(form.phone)) next.phone = "Enter a valid 10-digit phone number.";
    if (!form.destination) next.destination = "Select a destination.";
    if (!form.hotel) next.hotel = "Select a hotel.";
    if (!form.checkIn) next.checkIn = "Select a check-in date.";
    if (!form.checkOut) next.checkOut = "Select a check-out date.";
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) next.checkOut = "Check-out must be after check-in.";
    if (!form.room) next.room = "Select a room type.";
    return next;
  };

  const submit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      formRef.current?.querySelector(".input-error")?.focus();
      return;
    }

    const hotel = hotels.find((h) => h.id === form.hotel);
    const booking = {
      id: makeBookingId(),
      ...form,
      destinationName: selectedDestination?.name || "",
      hotelName: hotel?.name || "",
      status: "Confirmed",
      createdAt: new Date().toLocaleDateString("en-IN")
    };

    addBooking(booking);
    setSuccess(booking);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (success) {
    return (
      <section className="section page-section">
        <div className="container success-container">
          <div className="success-icon">✓</div>
          <span className="eyebrow">BOOKING CONFIRMED</span>
          <h1>Booking Confirmed!</h1>
          <p>Your trip has been booked successfully.</p>
          <div className="success-message">Booking ID: {success.id}</div>
          <div className="success-actions">
            <button className="btn btn-primary" onClick={() => navigate("/bookings")}>View My Bookings</button>
            <button className="btn btn-outline" onClick={() => {
              setSuccess(null);
              setForm({
                name: "",
                email: "",
                phone: "",
                destination: "",
                hotel: "",
                checkIn: "",
                checkOut: "",
                guests: "1",
                room: "",
                notes: ""
              });
              setErrors({});
            }}>Make Another Booking</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <div className="container narrow-container">
        <div className="page-header">
          <span className="eyebrow">PLAN YOUR TRIP</span>
          <h1>Booking details</h1>
          <p>Complete the form below to create a demo booking.</p>
        </div>

        <form className="form-card" ref={formRef} onSubmit={submit} noValidate>
          <div className="form-section">
            <h2>Guest information</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor={nameId}>Full Name *</label>
                <input id={nameId} name="name" value={form.name} onChange={update} className={errors.name ? "input-error" : ""} placeholder="Bhargavi Thumurothu" />
                {errors.name && <small>{errors.name}</small>}
              </div>
              <div className="form-group">
                <label htmlFor={emailId}>Email *</label>
                <input id={emailId} name="email" type="email" value={form.email} onChange={update} className={errors.email ? "input-error" : ""} placeholder="you@example.com" />
                {errors.email && <small>{errors.email}</small>}
              </div>
              <div className="form-group">
                <label htmlFor={phoneId}>Phone *</label>
                <input id={phoneId} name="phone" inputMode="numeric" value={form.phone} onChange={update} className={errors.phone ? "input-error" : ""} placeholder="10-digit phone number" />
                {errors.phone && <small>{errors.phone}</small>}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Trip details</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor={destinationId}>Destination *</label>
                <select id={destinationId} name="destination" value={form.destination} onChange={update}>
                  <option value="">Choose destination</option>
                  {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                {errors.destination && <small>{errors.destination}</small>}
              </div>
              <div className="form-group">
                <label htmlFor={hotelId}>Hotel *</label>
                <select id={hotelId} name="hotel" value={form.hotel} onChange={update}>
                  <option value="">Choose hotel</option>
                  {availableHotels.map((h) => <option key={h.id} value={h.id}>{h.name} — ₹{h.price}/night</option>)}
                </select>
                {errors.hotel && <small>{errors.hotel}</small>}
              </div>
              <div className="form-group">
                <label htmlFor={checkInId}>Check-in *</label>
                <input id={checkInId} name="checkIn" type="date" value={form.checkIn} onChange={update} className={errors.checkIn ? "input-error" : ""} min={new Date().toISOString().split("T")[0]} />
                {errors.checkIn && <small>{errors.checkIn}</small>}
              </div>
              <div className="form-group">
                <label htmlFor={checkOutId}>Check-out *</label>
                <input id={checkOutId} name="checkOut" type="date" value={form.checkOut} onChange={update} className={errors.checkOut ? "input-error" : ""} />
                {errors.checkOut && <small>{errors.checkOut}</small>}
              </div>
              <div className="form-group">
                <label htmlFor={guestsId}>Guests *</label>
                <select id={guestsId} name="guests" value={form.guests} onChange={update}>
                  {[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor={roomId}>Room Type *</label>
                <select id={roomId} name="room" value={form.room} onChange={update}>
                  <option value="">Choose room</option>
                  {(hotels.find((h) => h.id === form.hotel)?.rooms || []).map((room) => <option key={room}>{room}</option>)}
                </select>
                {errors.room && <small>{errors.room}</small>}
              </div>
            </div>
            <div className="form-group">
              <label>Special Requests</label>
              <textarea name="notes" value={form.notes} onChange={update} rows="4" placeholder="Airport pickup, dietary preference, celebration, etc."></textarea>
            </div>
          </div>

          <button className="btn btn-primary full-width" type="submit">Confirm Booking</button>
        </form>
      </div>
    </section>
  );
}