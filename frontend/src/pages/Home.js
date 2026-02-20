import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Home = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      const response = await axios.get(`${API_URL}/hotels`, {
        params: { search }
      });
      setHotels(response.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchHotels();
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <h1>Find Your Perfect Stay</h1>
          <p>Discover amazing hotels and book your next adventure</p>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search hotels by name, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      </div>

      <div className="container">
        <h2 className="section-title">Featured Hotels</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="hotels-grid">
            {hotels.map((hotel) => (
              <div key={hotel._id} className="hotel-card">
                {hotel.images && hotel.images[0] && (
                  <div className="hotel-image">
                    <img src={hotel.images[0]} alt={hotel.name} />
                  </div>
                )}
                <div className="hotel-info">
                  <h3>{hotel.name}</h3>
                  <p className="hotel-location">📍 {hotel.location}</p>
                  <p className="hotel-description">{hotel.description.substring(0, 100)}...</p>
                  <div className="hotel-footer">
                    <span className="hotel-price">${hotel.pricePerNight}/night</span>
                    <Link to={`/hotels/${hotel._id}`} className="btn btn-primary">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/hotels" className="btn btn-secondary">
            View All Hotels
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
