import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Hotels.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Hotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    minPrice: '',
    maxPrice: ''
  });

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.location) params.location = filters.location;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;

      const response = await axios.get(`${API_URL}/hotels`, { params });
      setHotels(response.data);
    } catch (error) {
      console.error('Error fetching hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchHotels();
  };

  return (
    <div className="hotels-page">
      <div className="container">
        <h1>All Hotels</h1>
        
        <form onSubmit={handleSearch} className="filters">
          <input
            type="text"
            name="search"
            placeholder="Search hotels..."
            value={filters.search}
            onChange={handleFilterChange}
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={filters.location}
            onChange={handleFilterChange}
          />
          <input
            type="number"
            name="minPrice"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={handleFilterChange}
          />
          <input
            type="number"
            name="maxPrice"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={handleFilterChange}
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        {loading ? (
          <div className="loading">Loading hotels...</div>
        ) : (
          <div className="hotels-grid">
            {hotels.length === 0 ? (
              <p>No hotels found</p>
            ) : (
              hotels.map((hotel) => (
                <div key={hotel._id} className="hotel-card">
                  {hotel.images && hotel.images[0] && (
                    <div className="hotel-image">
                      <img src={hotel.images[0]} alt={hotel.name} />
                    </div>
                  )}
                  <div className="hotel-info">
                    <h3>{hotel.name}</h3>
                    <p className="hotel-location">📍 {hotel.location}</p>
                    <p className="hotel-description">
                      {hotel.description.substring(0, 150)}...
                    </p>
                    {hotel.amenities && hotel.amenities.length > 0 && (
                      <div className="amenities">
                        {hotel.amenities.slice(0, 3).map((amenity, idx) => (
                          <span key={idx} className="amenity-tag">{amenity}</span>
                        ))}
                      </div>
                    )}
                    <div className="hotel-footer">
                      <span className="hotel-price">${hotel.pricePerNight}/night</span>
                      <Link to={`/hotels/${hotel._id}`} className="btn btn-primary">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Hotels;
