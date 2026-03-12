require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const Search = require('./models/Search');

const app = express();
app.set('trust proxy', true);
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Backend Health Route
app.get('/', (req, res) => res.send('WeatherScape API is running...'));

// Returns normalized forecast data for the client and stores explicit city searches.
app.get('/api/weather', async (req, res) => {
    const { lat, lon, city, timezone = 'auto' } = req.query;

    try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure,uv_index,dew_point_2m,is_day&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=${timezone}&timeformat=unixtime&models=best_match`;

        const response = await axios.get(url);
        const data = response.data;

        // Recent searches are tied to the request IP and exclude the geolocation shortcut.
        if (city && city.toLowerCase() !== 'current location' && lat && lon) {
            const ipAddress = req.ip;
            await Search.findOneAndUpdate(
                { ipAddress, city: city.toLowerCase() },
                { timestamp: Date.now(), lat: Number(lat), lon: Number(lon) },
                { upsert: true, new: true }
            );
        }

        res.json({
            name: city || 'Current Location',
            current: {
                temp: data.current.temperature_2m,
                feels_like: data.current.apparent_temperature,
                humidity: data.current.relative_humidity_2m,
                dew_point: data.current.dew_point_2m,
                wind: data.current.wind_speed_10m,
                pressure: data.current.surface_pressure,
                uv_index: data.current.uv_index,
                weather_code: data.current.weather_code,
                is_day: data.current.is_day
            },
            daily: data.daily,
            hourly: data.hourly
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});

// Provides autosuggest results for the location search box.
app.get('/api/search', async (req, res) => {
    const { query } = req.query;
    try {
        // Nominatim requests should include a User-Agent header.
        const response = await axios.get(`https://nominatim.openstreetmap.org/search?q=${query}&format=json&addressdetails=1&limit=5`, {
            headers: { 'User-Agent': 'MernWeatherApp/1.0' }
        });

        const suggestions = response.data.map(place => ({
            name: place.name,
            country: place.address.country,
            state: place.address.state || '',
            lat: place.lat,
            lon: place.lon
        }));

        res.json(suggestions);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch suggestions' });
    }
});

// Returns the latest saved searches for the current client IP.
app.get('/api/recent', async (req, res) => {
    try {
        const searches = await Search.find({ ipAddress: req.ip }).sort({ timestamp: -1 }).limit(5);
        res.json(searches);
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
