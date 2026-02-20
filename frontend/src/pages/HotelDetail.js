import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './HotelDetail.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const HotelDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({
    checkIn: null,
    checkOut: null,
    guests: 1
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchHotel();
  }, [id]);

  const fetchHotel = async () => {
    try {
      const response = await axios.get(`${API_URL}/hotels/${id}`);
      setHotel(response.data);
    } catch (error) {
      console.error('Error fetching hotel:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!user) {
      navigate('/login');
      return;
    }

    if (!booking.checkIn || !booking.checkOut) {
      setError('Please select check-in and check-out dates');
      return;
    }

    if (booking.checkIn >= booking.checkOut) {
      setError('Check-out date must be after check-in date');
      return;
    }

    setError('');
    setSuccess('');

    try {
      const response = await axios.post(`${API_URL}/bookings`, {
        hotelId: id,
        checkIn: booking.checkIn.toISOString(),
        checkOut: booking.checkOut.toISOString(),
        guests: booking.guests
      });

      setSuccess('Booking created successfully!');
      setTimeout(() => {
        navigate('/bookings');
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create booking');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!hotel) {
    return <div className="error-message">Hotel not found</div>;
  }

  const nights = booking.checkIn && booking.checkOut
    ? Math.ceil((booking.checkOut - booking.checkIn) / (1000 * 60 * 60 * 24))
    : 0;
  const totalPrice = nights * hotel.pricePerNight * booking.guests;

  return (
    <div className="hotel-detail">
      <div className="container">
        <div className="hotel-detail-content">
          <div className="hotel-main">
            <h1>{hotel.name}</h1>
            <p className="hotel-location">📍 {hotel.location}</p>
            <p className="hotel-address">{hotel.address}</p>

            {hotel.images && hotel.images.length > 0 && (
              <div className="hotel-images">
                {hotel.images.map((img, idx) => (
                  <img key={idx} src={img} alt={`${hotel.name} ${idx + 1}`} />
                ))}
              </div>
            )}

            <div className="hotel-description">
              <h2>Description</h2>
              <p>{hotel.description}</p>
            </div>

            {hotel.amenities && hotel.amenities.length > 0 && (
              <div className="hotel-amenities">
                <h2>Amenities</h2>
                <div className="amenities-grid">
                  {hotel.amenities.map((amenity, idx) => (
                    <div key={idx} className="amenity-item">{amenity}</div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="booking-sidebar">
            <div className="booking-card">
              <div className="price-section">
                <span className="price">${hotel.pricePerNight}</span>
                <span className="price-label">per night</span>
              </div>

              <form onSubmit={handleBooking}>
                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <div className="form-group">
                  <label>Check-in</label>
                  <DatePicker
                    selected={booking.checkIn}
                    onChange={(date) => setBooking({ ...booking, checkIn: date })}
                    minDate={new Date()}
                    dateFormat="MM/dd/yyyy"
                    placeholderText="Select check-in date"
                    className="date-input"
                  />
                </div>

                <div className="form-group">
                  <label>Check-out</label>
                  <DatePicker
                    selected={booking.checkOut}
                    onChange={(date) => setBooking({ ...booking, checkOut: date })}
                    minDate={booking.checkIn || new Date()}
                    dateFormat="MM/dd/yyyy"
                    placeholderText="Select check-out date"
                    className="date-input"
                  />
                </div>

                <div className="form-group">
                  <label>Guests</label>
                  <input
                    type="number"
                    min="1"
                    max={hotel.roomsAvailable || 10}
                    value={booking.guests}
                    onChange={(e) => setBooking({ ...booking, guests: parseInt(e.target.value) || 1 })}
                  />
                </div>

                {nights > 0 && (
                  <div className="price-breakdown">
                    <div className="price-row">
                      <span>${hotel.pricePerNight} x {nights} nights x {booking.guests} guests</span>
                    </div>
                    <div className="price-total">
                      <strong>Total: ${totalPrice}</strong>
                    </div>
                  </div>
                )}

                <button type="submit" className="btn btn-primary btn-block">
                  Book Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetail;
