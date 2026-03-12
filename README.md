<div align="center">

# WeatherScape

### High-Precision, Dynamic Weather Dashboard

![React](https://img.shields.io/badge/React-Vite-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb)

**[Live Demo](https://weatherscape-chi.vercel.app)**

<img src="client/public/icon.png" height="80" alt="WeatherScape Logo">

*A modern, full-stack weather application featuring high-resolution topographical forecasting, dynamic day/night visual themes, and IP-based personalized search history.*

</div>

---

# Table of Contents

* [Overview](#overview)
* [Features](#features)
* [Demo Screenshots](#demo-screenshots)
* [Tech Stack](#tech-stack)
* [Architecture](#architecture)
* [Installation & Setup](#installation--setup)
* [Usage](#usage)
* [API Documentation](#api-documentation)
* [Project Structure](#project-structure)
* [Acknowledgements](#acknowledgements)
* [Future Enhancements](#future-enhancements)
* [License](#license)
* [Contact](#contact)

---

# Overview

**WeatherScape** is a beautifully designed, highly accurate weather dashboard. Built on the MERN stack, it bypasses standard grid-based weather APIs by utilizing Open-Meteo's `best_match` models, ensuring precise temperature data even in complex topographical regions like high-altitude mountain towns. 

The application proxies all external API requests through a custom Node.js backend to ensure security and utilizes MongoDB to map recent searches to a user's IP address, delivering a personalized experience without requiring user authentication.

---

# Features

## Forecasting & Data
* **High-Res Topographical Models:** Delivers highly accurate temperature, wind, and precipitation data.
* **Advanced Metrics:** Displays UV Index, Surface Pressure, Humidity, and Dew Point.
* **Timelines:** Scrollable 24-hour forecast and a comprehensive 7-day outlook.
* **Dynamic Sun/Moon Arc:** Real-time, mathematically calculated animated arc showing the sun or moon's exact position based on local sunrise/sunset times.

## UI & Experience
* **Dynamic Weather Themes:** Background gradients and CSS particle animations (rain, snow, clouds, starry nights) morph seamlessly based on the current weather WMO code and day/night cycle.
* **Animated SVGs:** High-quality, beautifully rendered weather icons.
* **Responsive Design:** Fluid glass-morphism layout optimized for both desktop and mobile devices.
* **Custom Tooltips:** Sleek, hover-triggered UI helpers for optimal accessibility.

## Utility
* **Global Timezones:** Built-in timezone selector featuring 10 major global regions (UTC, EST, JST, IST, etc.) and auto-local detection.
* **Unit Toggling:** Instant state-based switching between Celsius (°C) and Fahrenheit (°F).
* **Smart Search:** Debounced autocomplete partial-search utilizing the OpenStreetMap (Nominatim) API.
* **IP-Based Memory:** Remembers your top 5 recent city searches using MongoDB.

---

# Demo Screenshots

<div align="center">

## Desktop Dashboard

![desktop-day](screenshots/desktop-day.jpeg)
![desktop-night](screenshots/desktop-night.jpeg)
![search](screenshots/search.jpeg)
![time-zone](screenshots/time-zone.png)

## Mobile Dashboard

![Mobile View - Night](screenshots/mobile.jpeg)

</div>

---

# Tech Stack

## Frontend
* **React.js (Vite)**
* **Tailwind CSS** (for responsive layouts and dynamic gradient themes)
* **Framer Motion** (for page transitions and sliding dropdowns)
* **Lucide-React** & **Basmilius Meteocons** (Icons)
* **Axios** & **Lodash** (Debounced API requests)
* **Date-fns-tz** (Timezone formatting)

## Backend
* **Node.js & Express.js** (API Proxy)
* **MongoDB & Mongoose** (Database & Schemas)
* **Cors & Dotenv**

## External APIs
* **Open-Meteo API** (100% Free, High-Res ECMWF Weather Data)
* **Nominatim API** (OpenStreetMap Geocoding)

---

# Architecture

## High-Level Architecture

```mermaid
---
config:
  layout: elk
  look: neo
---
flowchart BT
 subgraph subGraph0["Frontend (React / Vite)"]
        A["User Interface"]
        S["State Management"]
  end
 subgraph subGraph1["Backend (Node / Express)"]
        B["Express Router / Proxy"]
        C1["Weather Controller"]
        C2["Search Controller"]
        C3["DB Controller (IP tracking)"]
  end
 subgraph subGraph2["External Services"]
        D[("MongoDB (Recent Searches)")]
        E(("Open-Meteo API"))
        F(("Nominatim API"))
  end
    A -- Axios HTTP --> B
    B --> C1 & C2 & C3
    C1 -- Fetch Forecast --> E
    C2 -- Fetch Geodata --> F
    C3 -- Read/Write --> D
    E & F & D --> B
    B -- JSON Response --> A

```

---

# Installation & Setup

## Prerequisites

* Node.js 18+
* npm 9+
* MongoDB Connection String (Local or Atlas)

---

## 1. Clone Repository

```bash
git clone [https://github.com/SreejitBakshi10/weatherscape.git](https://github.com/SreejitBakshi10/weatherscape.git)
cd weatherscape

```

## 2. Backend Setup

```bash
cd server
npm install

```

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

```

Start the backend server:

```bash
npm run dev

```

## 3. Frontend Setup

```bash
cd ../client
npm install

```

Create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:5000

```

Start the Vite development server:

```bash
npm run dev

```

The application will be running at `http://localhost:5173`.

---

# Usage

1. Launch the application; it will prompt for location access to load your local weather.
2. Use the **Search Bar** to type a partial city name (e.g., "Lon" for London) and select from the dropdown.
3. Toggle units using the **°C / °F** button.
4. Click the **Globe Icon** to seamlessly change the dashboard's timezone to view local times globally.
5. Click on any city pill in the **Recent Searches** section to instantly reload that location's data.

---

# API Documentation

The React frontend communicates exclusively with the custom Node.js backend to prevent CORS issues and hide logic.

## Base URL

```
http://localhost:5000/api

```

### 1. Get Weather Data

```http
GET /weather?lat={latitude}&lon={longitude}&city={cityName}&timezone={tz}

```

* **Description:** Proxies Open-Meteo's `best_match` forecast models and maps WMO codes. Saves the search to DB if a city name is provided.
* **Returns:** Unified JSON object containing `current`, `hourly`, and `daily` arrays.

### 2. Search City (Autocomplete)

```http
GET /search?query={partial_string}

```

* **Description:** Proxies the Nominatim OpenStreetMap API.
* **Returns:** Array of top 5 location objects `[{ name, state, country, lat, lon }]`.

### 3. Get Recent Searches

```http
GET /recent

```

* **Description:** Queries MongoDB for the top 5 recent searches mapped to the requester's IP Address.
* **Returns:** Array of recent search objects.

---

# Project Structure

```text
weatherscape/
│
├── server/                               # Node.js + Express Backend
│   ├── models/
│   │   └── Search.js                     # Mongoose Schema (IP, City, Lat, Lon)
│   ├── server.js                         # Main Express application & API Routes
│   ├── .env                              # Backend environment variables
│   └── package.json                      
│
├── client/                               # React + Vite Frontend
│   ├── public/
│   │   └── icons/                        # 150+ Basmilius Weather SVGs
│   ├── src/
│   │   ├── App.jsx                       # Main Application Component & Logic
│   │   ├── App.css                       # CSS Animations (Rain, Snow, Stars)
│   │   ├── index.css                     # Tailwind Directives & Utilities
│   │   └── main.jsx                      # React DOM Entry Point
│   ├── tailwind.config.js                # Tailwind theme mapping & safelist
│   ├── .env                              # Frontend environment variables
│   └── package.json                      
│
├── screenshots/                          # Documentation images
├── .gitignore                            
├── LICENSE                               
└── README.md                             # Project documentation

```

---

# Future Enhancements

* **Interactive Radar Maps:** Integration with Leaflet.js to show real-time precipitation radar.
* **Air Quality Index (AQI):** Adding a dedicated panel for specific pollutants (PM2.5, PM10).
* **Multi-Language Support:** Localizing weather descriptions and UI elements based on browser language.
* **PWA Support:** Configuring service workers to make the app installable on mobile devices.

---

# Acknowledgements

This project was made possible thanks to the generous contributions of the open-source community. A special thank you to:

* **[Open-Meteo](https://open-meteo.com/):** For providing an incredibly detailed, fast, and completely free weather API. Their `best_match` models power the high-resolution topographical forecasting in this application without the need for API keys.
* **[Bas Milius (Meteocons)](https://github.com/basmilius/weather-icons):** For creating and open-sourcing the stunning, meticulously crafted animated SVG weather icons that bring the WeatherScape dashboard to life.

---

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## Contact

**Sreejit Bakshi**

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)](https://github.com/SreejitBakshi10)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/sreejit-bakshi-156133324)

**Project Link**: [https://github.com/SreejitBakshi10/weatherscape](https://github.com/SreejitBakshi10/weatherscape)

**Live Demo**: [https://weatherscape-chi.vercel.app](https://weatherscape-chi.vercel.app)