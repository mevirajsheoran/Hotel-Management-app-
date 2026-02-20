import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  const [showHotelForm, setShowHotelForm] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [hotelForm, setHotelForm] = useState({
    name: '',
    description: '',
    location: '',
    address: '',
    pricePerNight: '',
    roomsAvailable: '',
    amenities: '',
    images: ''
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, hotelsRes, bookingsRes, usersRes] = await Promise.all([
        axios.get(`${API_URL}/admin/stats`),
        axios.get(`${API_URL}/hotels`),
        axios.get(`${API_URL}/admin/bookings`),
        axios.get(`${API_URL}/admin/users`)
      ]);

      setStats(statsRes.data.stats);
      setHotels(hotelsRes.data);
      setBookings(bookingsRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleHotelSubmit = async (e) => {
    e.preventDefault();
    try {
      const hotelData = {
        ...hotelForm,
        pricePerNight: parseFloat(hotelForm.pricePerNight),
        roomsAvailable: parseInt(hotelForm.roomsAvailable),
        amenities: hotelForm.amenities.split(',').map(a => a.trim()).filter(a => a),
        images: hotelForm.images.split(',').map(i => i.trim()).filter(i => i)
      };

      if (editingHotel) {
        await axios.put(`${API_URL}/hotels/${editingHotel._id}`, hotelData);
      } else {
        await axios.post(`${API_URL}/hotels`, hotelData);
      }

      setShowHotelForm(false);
      setEditingHotel(null);
      setHotelForm({
        name: '',
        description: '',
        location: '',
        address: '',
        pricePerNight: '',
        roomsAvailable: '',
        amenities: '',
        images: ''
      });
      fetchDashboardData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save hotel');
    }
  };

  const handleEditHotel = (hotel) => {
    setEditingHotel(hotel);
    setHotelForm({
      name: hotel.name,
      description: hotel.description,
      location: hotel.location,
      address: hotel.address,
      pricePerNight: hotel.pricePerNight.toString(),
      roomsAvailable: hotel.roomsAvailable.toString(),
      amenities: hotel.amenities?.join(', ') || '',
      images: hotel.images?.join(', ') || ''
    });
    setShowHotelForm(true);
  };

  const handleDeleteHotel = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hotel?')) {
      return;
    }

    try {
      await axios.delete(`${API_URL}/hotels/${id}`);
      fetchDashboardData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete hotel');
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      await axios.put(`${API_URL}/admin/bookings/${bookingId}/status`, { status });
      fetchDashboardData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update booking status');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1>Admin Dashboard</h1>

        <div className="admin-tabs">
          <button
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={activeTab === 'hotels' ? 'active' : ''}
            onClick={() => setActiveTab('hotels')}
          >
            Hotels
          </button>
          <button
            className={activeTab === 'bookings' ? 'active' : ''}
            onClick={() => setActiveTab('bookings')}
          >
            Bookings
          </button>
          <button
            className={activeTab === 'users' ? 'active' : ''}
            onClick={() => setActiveTab('users')}
          >
            Users
          </button>
        </div>

        {activeTab === 'dashboard' && stats && (
          <div className="dashboard-stats">
            <div className="stat-card">
              <h3>Total Hotels</h3>
              <p className="stat-number">{stats.totalHotels}</p>
            </div>
            <div className="stat-card">
              <h3>Total Bookings</h3>
              <p className="stat-number">{stats.totalBookings}</p>
            </div>
            <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-number">{stats.totalUsers}</p>
            </div>
            <div className="stat-card">
              <h3>Total Revenue</h3>
              <p className="stat-number">${stats.totalRevenue.toFixed(2)}</p>
            </div>
          </div>
        )}

        {activeTab === 'hotels' && (
          <div className="admin-section">
            <div className="section-header">
              <h2>Hotels Management</h2>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowHotelForm(true);
                  setEditingHotel(null);
                  setHotelForm({
                    name: '',
                    description: '',
                    location: '',
                    address: '',
                    pricePerNight: '',
                    roomsAvailable: '',
                    amenities: '',
                    images: ''
                  });
                }}
              >
                Add New Hotel
              </button>
            </div>

            {showHotelForm && (
              <div className="hotel-form-card">
                <h3>{editingHotel ? 'Edit Hotel' : 'Add New Hotel'}</h3>
                <form onSubmit={handleHotelSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Hotel Name</label>
                      <input
                        type="text"
                        value={hotelForm.name}
                        onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Location</label>
                      <input
                        type="text"
                        value={hotelForm.location}
                        onChange={(e) => setHotelForm({ ...hotelForm, location: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Address</label>
                    <input
                      type="text"
                      value={hotelForm.address}
                      onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      value={hotelForm.description}
                      onChange={(e) => setHotelForm({ ...hotelForm, description: e.target.value })}
                      rows="4"
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Price Per Night ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={hotelForm.pricePerNight}
                        onChange={(e) => setHotelForm({ ...hotelForm, pricePerNight: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Rooms Available</label>
                      <input
                        type="number"
                        value={hotelForm.roomsAvailable}
                        onChange={(e) => setHotelForm({ ...hotelForm, roomsAvailable: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Amenities (comma separated)</label>
                    <input
                      type="text"
                      value={hotelForm.amenities}
                      onChange={(e) => setHotelForm({ ...hotelForm, amenities: e.target.value })}
                      placeholder="WiFi, Pool, Gym, Spa"
                    />
                  </div>
                  <div className="form-group">
                    <label>Image URLs (comma separated)</label>
                    <input
                      type="text"
                      value={hotelForm.images}
                      onChange={(e) => setHotelForm({ ...hotelForm, images: e.target.value })}
                      placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                    />
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                      {editingHotel ? 'Update Hotel' : 'Add Hotel'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setShowHotelForm(false);
                        setEditingHotel(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="hotels-list">
              {hotels.map((hotel) => (
                <div key={hotel._id} className="hotel-item">
                  <div className="hotel-item-content">
                    <h3>{hotel.name}</h3>
                    <p>{hotel.location}</p>
                    <p>${hotel.pricePerNight}/night | {hotel.roomsAvailable} rooms</p>
                  </div>
                  <div className="hotel-item-actions">
                    <button
                      className="btn btn-secondary"
                      onClick={() => handleEditHotel(hotel)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeleteHotel(hotel._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="admin-section">
            <h2>All Bookings</h2>
            <div className="bookings-table">
              {bookings.map((booking) => (
                <div key={booking._id} className="booking-item">
                  <div className="booking-info">
                    <h4>{booking.hotel?.name || 'N/A'}</h4>
                    <p>User: {booking.user?.name} ({booking.user?.email})</p>
                    <p>
                      {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                    </p>
                    <p>Guests: {booking.guests} | Total: ${booking.totalPrice}</p>
                    <p>Status: {booking.status} | Payment: {booking.paymentStatus}</p>
                  </div>
                  <div className="booking-actions">
                    <select
                      value={booking.status}
                      onChange={(e) => handleUpdateBookingStatus(booking._id, e.target.value)}
                      className="status-select"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="cancelled">Cancelled</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="admin-section">
            <h2>All Users</h2>
            <div className="users-list">
              {users.map((user) => (
                <div key={user._id} className="user-item">
                  <div>
                    <h4>{user.name}</h4>
                    <p>{user.email}</p>
                    <p>Joined: {formatDate(user.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
