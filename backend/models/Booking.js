const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  hotel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hotel',
    required: true
  },
  checkIn: {
    type: Date,
    required: true
  },
  checkOut: {
    type: Date,
    required: true
  },
  guests: {
    type: Number,
    required: true,
    min: 1
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'refunded'],
    default: 'pending'
  }
}, {
  timestamps: true
});

// Calculate total price before saving
bookingSchema.pre('save', async function(next) {
  if (this.isModified('checkIn') || this.isModified('checkOut') || this.isModified('guests')) {
    const Hotel = mongoose.model('Hotel');
    const hotel = await Hotel.findById(this.hotel);
    if (hotel) {
      const nights = Math.ceil((this.checkOut - this.checkIn) / (1000 * 60 * 60 * 24));
      this.totalPrice = hotel.pricePerNight * nights * this.guests;
    }
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
