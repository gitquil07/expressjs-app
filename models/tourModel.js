const mongoose = require('mongoose');

// Defining schema
const tourSchema = new mongoose.Schema({
  // name: String,
  // price: Number,
  // Schema options example
  rating: {
    type: Number,
    default: 4.5
  },
  price: {
    type: Number,
    required: [true, 'A tour must have a price']
  },
  name: {
    type: String,
    required: [true, 'A tour must have a name'],
    unique: true
  }
});

// Defining model
const Tour = mongoose.model('Tour', tourSchema);

module.exports = Tour;
