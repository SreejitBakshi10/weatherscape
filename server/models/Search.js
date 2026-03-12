const mongoose = require('mongoose');

const searchSchema = new mongoose.Schema({
    ipAddress: { type: String, required: true },
    city: { type: String, required: true },
    lat: { type: Number, required: true }, 
    lon: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now }
});

searchSchema.index({ timestamp: 1 }, { expireAfterSeconds: 604800 });

module.exports = mongoose.model('Search', searchSchema);