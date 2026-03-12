import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import { debounce } from 'lodash';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Droplets, Wind, Sun, Moon, Cloud, Snowflake, CloudLightning, Loader2, Globe } from 'lucide-react';
import { formatInTimeZone } from 'date-fns-tz';
import toast, { Toaster } from 'react-hot-toast';

import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// Maps Open-Meteo weather codes to readable labels and local SVG icon ids.
const getWeatherDetails = (code, isDay = 1) => {
  const isNight = isDay === 0;
  const map = {
    0: { desc: 'Clear sky', icon: isNight ? 'clear-night' : 'clear-day' },
    1: { desc: 'Mainly clear', icon: isNight ? 'clear-night' : 'clear-day' },
    2: { desc: 'Partly cloudy', icon: isNight ? 'partly-cloudy-night' : 'partly-cloudy-day' },
    3: { desc: 'Overcast', icon: isNight ? 'overcast-night' : 'overcast-day' },
    45: { desc: 'Fog', icon: isNight ? 'fog-night' : 'fog-day' },
    48: { desc: 'Rime fog', icon: isNight ? 'fog-night' : 'fog-day' },
    51: { desc: 'Light drizzle', icon: isNight ? 'overcast-night-drizzle' : 'overcast-day-drizzle' },
    53: { desc: 'Moderate drizzle', icon: 'drizzle' },
    55: { desc: 'Dense drizzle', icon: 'extreme-drizzle' },
    56: { desc: 'Light freezing drizzle', icon: isNight ? 'overcast-night-sleet' : 'overcast-day-sleet' },
    57: { desc: 'Dense freezing drizzle', icon: 'extreme-sleet' },
    61: { desc: 'Slight rain', icon: isNight ? 'overcast-night-rain' : 'overcast-day-rain' },
    63: { desc: 'Moderate rain', icon: 'rain' },
    65: { desc: 'Heavy rain', icon: 'extreme-rain' },
    66: { desc: 'Light freezing rain', icon: isNight ? 'overcast-night-sleet' : 'overcast-day-sleet' },
    67: { desc: 'Heavy freezing rain', icon: 'extreme-sleet' },
    71: { desc: 'Slight snow', icon: isNight ? 'overcast-night-snow' : 'overcast-day-snow' },
    73: { desc: 'Moderate snow', icon: 'snow' },
    75: { desc: 'Heavy snow', icon: 'extreme-snow' },
    77: { desc: 'Snow grains', icon: 'snow' },
    80: { desc: 'Rain showers', icon: isNight ? 'partly-cloudy-night-rain' : 'partly-cloudy-day-rain' },
    81: { desc: 'Heavy showers', icon: 'extreme-rain' },
    82: { desc: 'Violent showers', icon: 'extreme-rain' },
    85: { desc: 'Snow showers', icon: isNight ? 'partly-cloudy-night-snow' : 'partly-cloudy-day-snow' },
    86: { desc: 'Heavy snow showers', icon: 'extreme-snow' },
    95: { desc: 'Thunderstorm', icon: isNight ? 'thunderstorms-night' : 'thunderstorms-day' },
    96: { desc: 'Thunderstorm with hail', icon: isNight ? 'thunderstorms-night-extreme-snow' : 'thunderstorms-day-extreme-snow' },
    99: { desc: 'Thunderstorm extreme hail', icon: isNight ? 'thunderstorms-night-extreme-snow' : 'thunderstorms-day-extreme-snow' }
  };
  return map[code] || { desc: 'Unknown', icon: isNight ? 'clear-night' : 'clear-day' };
};

const getThemeClass = (code, isDay) => {
  if (isDay === 0) {
    if (code <= 3) return 'from-slate-900 via-indigo-950 to-slate-900 text-white animate-bg';
    return 'from-slate-900 via-gray-900 to-black text-white animate-bg';
  }
  if (code <= 1) return 'from-blue-500 via-blue-400 to-blue-200 text-white animate-bg';
  if (code <= 3) return 'from-gray-600 via-gray-500 to-gray-400 text-white animate-bg';
  if (code >= 51 && code <= 67) return 'from-slate-800 via-slate-700 to-slate-600 text-white animate-bg';
  if (code >= 71 && code <= 86) return 'from-blue-200 via-blue-100 to-white text-gray-800 animate-bg';
  if (code >= 95) return 'from-zinc-900 via-purple-900 to-slate-900 text-white animate-bg';
  return 'from-blue-500 via-blue-400 to-blue-200 text-white animate-bg';
};

const WeatherIcon = ({ iconId, className }) => {
  const baseUrl = "/icons/";
  return <img src={`${baseUrl}${iconId || 'clear-day'}.svg`} alt="weather icon" className={`drop-shadow-2xl object-contain ${className}`} />;
};

// Renders condition-specific ambient effects behind the main weather card.
const WeatherAnimation = ({ code, isDay }) => {
  const stars = isDay === 0 && code <= 3 ? <div className="absolute inset-0 z-0 starry-bg opacity-70 pointer-events-none"></div> : null;

  if (code === 2 || code === 3) {
    return (
      <>
        {stars}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
          <Cloud size={100} className="absolute top-20 text-white/40 cloud-1" />
          <Cloud size={150} className="absolute top-40 text-white/30 cloud-2" />
          <Cloud size={80} className="absolute top-10 text-white/50 cloud-3" />
        </div>
      </>
    );
  }
  if (code >= 51 && code <= 67) return <><div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex justify-between px-4">{[...Array(20)].map((_, i) => <div key={i} className="rain-drop" style={{ animationDelay: `${Math.random()}s`, opacity: Math.random() }} />)}</div></>;
  if (code >= 71 && code <= 86) return <><div className="absolute inset-0 overflow-hidden pointer-events-none z-0 flex justify-between px-4">{[...Array(20)].map((_, i) => <div key={i} className="snow-flake" style={{ animationDelay: `${Math.random() * 3}s`, left: `${Math.random() * 100}%`, position: 'absolute' }} />)}</div></>;
  if (code >= 95) return <><div className="absolute inset-0 pointer-events-none z-0 thunder-bg"></div></>;

  return stars;
};

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recent, setRecent] = useState([]);
  const [isTzOpen, setIsTzOpen] = useState(false);
  const [timezone, setTimezone] = useState('auto');
  const [unit, setUnit] = useState('C');

  const currentCoords = useRef({ lat: null, lon: null, name: '' });

  useEffect(() => {
    // Default to the user's geolocation and fall back to New Delhi if permission is denied.
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, 'Current Location', timezone),
      () => fetchWeather(28.6138954, 77.2090057, 'New Delhi', timezone)
    );
    fetchRecent();
  }, []);

  const fetchWeather = async (lat, lon, cityName, requestedTimezone = timezone) => {
    setLoading(true); setSuggestions([]); setQuery('');
    currentCoords.current = { lat, lon, name: cityName };
    const toastId = toast.loading('Fetching ECMWF weather models...');

    try {
      const res = await axios.get(`${API_URL}/api/weather`, {
        params: { lat, lon, city: cityName, timezone: requestedTimezone }
      });
      setWeather(res.data);
      fetchRecent();
      toast.success(`Weather updated`, { id: toastId });
    } catch (err) {
      toast.error("Could not fetch weather data.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const fetchRecent = async () => {
    try { const res = await axios.get(`${API_URL}/api/recent`); setRecent(res.data); } catch (err) { }
  };

  const fetchSuggestions = useCallback(
    debounce(async (searchQuery) => {
      if (!searchQuery) return setSuggestions([]);
      try { const res = await axios.get(`${API_URL}/api/search?query=${searchQuery}`); setSuggestions(res.data); } catch (err) { }
    }, 400), []
  );

  const formatTemp = (tempC) => unit === 'C' ? Math.round(tempC) : Math.round((tempC * 9 / 5) + 32);

  const getArcProgress = () => {
    if (!weather) return 0;
    const now = Math.floor(Date.now() / 1000);
    const sunrise = weather.daily.sunrise[0];
    const sunset = weather.daily.sunset[0];
    if (now < sunrise) return 0;
    if (now > sunset) return 1;
    return (now - sunrise) / (sunset - sunrise);
  };

  const getTimeString = (unixTime, formatOptions) => {
    const tzString = timezone === 'auto' ? Intl.DateTimeFormat().resolvedOptions().timeZone : timezone;
    return new Date(unixTime * 1000).toLocaleTimeString([], { ...formatOptions, timeZone: tzString });
  };

  const themeClass = weather ? getThemeClass(weather.current.weather_code, weather.current.is_day) : 'from-blue-500 to-blue-300';
  const displayTime = weather ? formatInTimeZone(new Date(), timezone === 'auto' ? Intl.DateTimeFormat().resolvedOptions().timeZone : timezone, 'EEEE, MMM d, yyyy | h:mm a') : '';
  const currentDetails = weather ? getWeatherDetails(weather.current.weather_code, weather.current.is_day) : {};

  return (
    <div className={`w-full min-h-screen flex justify-center items-start sm:items-center py-12 px-4 bg-gradient-to-br ${themeClass} transition-all duration-1000 relative`}>
      {weather && <WeatherAnimation code={weather.current.weather_code} isDay={weather.current.is_day} />}
      <Toaster position="top-center" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md sm:max-w-4xl bg-black/20 backdrop-blur-2xl sm:rounded-[3rem] rounded-3xl p-6 shadow-2xl border border-white/10 flex flex-col sm:flex-row gap-8 z-10">

        <div className="w-full sm:w-1/3 flex flex-col">
          <div className="flex gap-2 mb-6 relative z-50">

            <div className="relative flex-1">
              <input type="text" value={query} onChange={(e) => { setQuery(e.target.value); fetchSuggestions(e.target.value); }} placeholder="Search city..." className="w-full h-[56px] px-4 pl-12 rounded-2xl bg-white/10 backdrop-blur-md outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/70 shadow-inner" />
              <Search className="absolute left-4 top-[18px] opacity-70" size={20} />
              <AnimatePresence>
                {suggestions.length > 0 && (
                  <motion.ul className="absolute w-full mt-2 bg-white/90 backdrop-blur-xl text-gray-800 rounded-xl shadow-xl overflow-hidden">
                    {suggestions.map((s, i) => (
                      <li key={i} onClick={() => fetchWeather(s.lat, s.lon, s.name)} className="p-3 hover:bg-black/5 cursor-pointer border-b border-black/5 last:border-0 capitalize">{s.name}, {s.country}</li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            <div className="relative h-[56px] w-14 flex-shrink-0 group">
              <button onClick={() => setIsTzOpen(!isTzOpen)} className="w-full h-full rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white shadow-inner">
                <Globe size={22} className="opacity-90" />
              </button>

              {!isTzOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-2 bg-[#1e293b]/95 backdrop-blur-xl border border-white/10 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-xl z-[70]">
                  Change Timezone
                </div>
              )}

              <AnimatePresence>
                {isTzOpen && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 top-full mt-3 w-52 max-h-64 overflow-y-auto scrollbar-hide bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-white/20 z-[60]"
                  >
                    {[
                      { label: 'Local Time (Auto)', value: 'auto' },
                      { label: 'UTC (+00:00)', value: 'UTC' },
                      { label: 'CET (+01:00)', value: 'Europe/Paris' },
                      { label: 'EET (+02:00)', value: 'Europe/Athens' },
                      { label: 'Moscow (+03:00)', value: 'Europe/Moscow' },
                      { label: 'PKT (+05:00)', value: 'Asia/Karachi' },
                      { label: 'IST (+05:30)', value: 'Asia/Kolkata' },
                      { label: 'CST (+08:00)', value: 'Asia/Shanghai' },
                      { label: 'JST (+09:00)', value: 'Asia/Tokyo' },
                      { label: 'AEST (+10:00)', value: 'Australia/Sydney' },
                      { label: 'EST (-05:00)', value: 'America/New_York' }
                    ].map((tz) => (
                      <button
                        key={tz.value}
                        onClick={() => { setTimezone(tz.value); setIsTzOpen(false); if (currentCoords.current.lat) fetchWeather(currentCoords.current.lat, currentCoords.current.lon, currentCoords.current.name, tz.value); }}
                        className={`w-full text-left px-4 py-3 text-sm hover:bg-blue-50 transition-colors border-b border-gray-100 last:border-0 ${timezone === tz.value ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-800'}`}
                      >
                        {tz.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative h-[56px] w-14 flex-shrink-0 group">
              <button
                onClick={() => setUnit(unit === 'C' ? 'F' : 'C')}
                className="w-full h-full rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white font-bold shadow-inner"
              >
                °{unit}
              </button>

              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 px-3 py-2 bg-[#1e293b]/95 backdrop-blur-xl border border-white/10 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-xl z-[70]">
                Switch to °{unit === 'C' ? 'F' : 'C'}
              </div>
            </div>

          </div>

          {loading ? (
            <div className="flex-1 flex justify-center items-center py-20"><Loader2 className="animate-spin w-12 h-12 text-white" /></div>
          ) : weather && (
            <div className="flex flex-col items-center flex-1">
              <h1 className="text-3xl font-bold flex items-center gap-2 capitalize"><MapPin size={24} /> {weather.name}</h1>
              <p className="text-sm opacity-80 mt-1 text-center">{displayTime}</p>
              <WeatherIcon iconId={currentDetails.icon} className="w-40 h-40 mt-8 mb-4" />

              <p className="text-8xl font-light mt-4 tracking-tighter">{formatTemp(weather.current.temp)}°</p>
              <p className="text-2xl capitalize font-medium mt-2">{currentDetails.desc}</p>
              <p className="opacity-80 mt-1">Feels like {formatTemp(weather.current.feels_like)}°</p>

              {recent.length > 0 && (
                <div className="mt-auto w-full pt-6">
                  <h3 className="text-xs uppercase tracking-widest mb-3 opacity-70">Recent</h3>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => navigator.geolocation.getCurrentPosition(pos => fetchWeather(pos.coords.latitude, pos.coords.longitude, 'Current Location'))} className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full text-sm transition-colors flex items-center gap-1"><MapPin size={14} /> Current</button>
                    {recent.map((item, idx) => (
                      <button key={idx} onClick={() => fetchWeather(item.lat, item.lon, item.city)} className="px-3 py-1.5 bg-black/20 hover:bg-black/30 rounded-full text-sm capitalize transition-colors">{item.city}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {weather && !loading && (
          <div className="w-full sm:w-2/3 flex flex-col gap-4 relative z-10">

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/10 backdrop-blur-md rounded-3xl p-5 border border-white/5">
                <div className="flex items-center gap-2 opacity-80 mb-4"><Wind size={18} /> Wind</div>
                <p className="text-3xl font-semibold">{weather.current.wind} <span className="text-lg font-normal">km/h</span></p>
              </div>
              <div className="bg-black/10 backdrop-blur-md rounded-3xl p-5 border border-white/5">
                <div className="flex items-center gap-2 opacity-80 mb-4"><Droplets size={18} /> Humidity</div>
                <p className="text-3xl font-semibold">{weather.current.humidity}%</p>
                <p className="text-sm opacity-70 mt-1">Dew point {formatTemp(weather.current.dew_point)}°</p>
              </div>
              <div className="bg-black/10 backdrop-blur-md rounded-3xl p-5 border border-white/5">
                <div className="flex items-center gap-2 opacity-80 mb-4"><Sun size={18} /> UV Index</div>
                <p className="text-3xl font-semibold">{weather.current.uv_index}</p>
                <p className="text-sm opacity-70 mt-1">{weather.current.uv_index > 5 ? 'High' : 'Low'}</p>
              </div>
              <div className="bg-black/10 backdrop-blur-md rounded-3xl p-5 border border-white/5">
                <div className="flex items-center gap-2 opacity-80 mb-4"><Cloud size={18} /> Pressure</div>
                <p className="text-3xl font-semibold">{weather.current.pressure} <span className="text-lg font-normal">mBar</span></p>
              </div>
            </div>

            <div className="bg-black/10 backdrop-blur-md rounded-3xl p-5 border border-white/5 overflow-hidden">
              <h3 className="opacity-80 mb-4">Hourly Details</h3>
              <div className="flex overflow-x-auto pb-2 gap-6 scrollbar-hide">
                {weather.hourly.time.slice(0, 24).map((time, index) => {
                  if (index % 2 !== 0) return null;
                  const hrDetails = getWeatherDetails(weather.hourly.weather_code[index], weather.hourly.is_day[index]);
                  return (
                    <div key={index} className="flex flex-col items-center min-w-[60px]">
                      <p className="text-sm opacity-80">{getTimeString(time, { hour: 'numeric' })}</p>
                      <WeatherIcon iconId={hrDetails.icon} className="w-8 h-8 my-2" />
                      <p className="text-lg font-semibold">{formatTemp(weather.hourly.temperature_2m[index])}°</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-black/10 backdrop-blur-md rounded-3xl p-5 border border-white/5 flex flex-col justify-between">
              <h3 className="opacity-80 mb-4">Sunrise & Sunset</h3>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-sm opacity-70">Sunrise</p>
                  <p className="text-2xl font-semibold">{getTimeString(weather.daily.sunrise[0], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>

                {/* The rotating indicator tracks daylight progress between sunrise and sunset. */}
                <div className="relative w-40 h-20 border-t-2 border-x-2 border-dashed border-white/50 rounded-t-full mt-4 mx-auto">
                  <div
                    className="absolute bottom-0 left-0 w-full h-full origin-bottom"
                    style={{ transform: `rotate(${-90 + (getArcProgress() * 180)}deg)` }}
                  >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1e293b] p-1 rounded-full shadow-lg">
                      {weather.current.is_day === 0 ? <Moon size={14} className="text-gray-300" /> : <Sun size={14} className="text-yellow-300" />}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm opacity-70">Sunset</p>
                  <p className="text-2xl font-semibold">{getTimeString(weather.daily.sunset[0], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
              </div>
            </div>

            <div className="bg-black/10 backdrop-blur-md rounded-3xl p-5 border border-white/5 mt-4">
              <h3 className="opacity-80 mb-4">7-Day Forecast</h3>
              <div className="flex flex-col gap-3">
                {weather.daily.time.slice(0, 7).map((date, index) => {
                  const dailyDetails = getWeatherDetails(weather.daily.weather_code[index], 1);
                  return (
                    <div key={index} className="flex items-center justify-between border-b border-white/5 pb-2 last:border-0 last:pb-0">
                      <span className="w-1/3 text-sm font-medium opacity-90">{index === 0 ? 'Today' : getTimeString(date, { weekday: 'short' })}</span>
                      <div className="w-1/3 flex justify-center opacity-80"><WeatherIcon iconId={dailyDetails.icon} className="w-8 h-8" /></div>
                      <div className="w-1/3 flex justify-end gap-3 text-sm">
                        <span className="opacity-60">{formatTemp(weather.daily.temperature_2m_min[index])}°</span>
                        <span className="font-semibold">{formatTemp(weather.daily.temperature_2m_max[index])}°</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

export default App;
