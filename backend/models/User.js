const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  wishlist: {
    type: [Object], // Caches full Gym data objects {id, name, location, price, rating, image}
    default: []
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
