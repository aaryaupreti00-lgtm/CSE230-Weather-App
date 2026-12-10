# SkyCheck Weather App

A responsive multi-page weather app built with React for CSE 230: Web Design and Development.

## Features
- Three pages with React Router: Home (`/`), About (`/about`), Contact (`/contact`)
- Shared Navbar that switches pages without reloading
- Live weather for a default city on load (Temperature, Feels like, Humidity, Conditions, Wind, Pressure, Visibility)
- Dropdown with six cities; picking a city fetches new data
- Temperature unit toggle (°C / °F) and Light/Dark mode, both saved in Local Storage
- Accessible contact form with paired labels

## API Choice
This project uses the **OpenWeatherMap Current Weather API** (`https://api.openweathermap.org/data/2.5/weather`). It returns temperature, humidity and conditions as JSON and has a free plan for students.

## Tech Stack
React, Vite, React Router, Axios, CSS, OpenWeatherMap API

## Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/aaryaupreti00-lgtm/CSE230-Weather-App.git
   cd CSE230-Weather-App
   ```
2. Install the packages:
   ```bash
   npm install
   ```
3. Create a file named `.env` in the project root (see below).
4. Start the app:
   ```bash
   npm run dev
   ```
5. Open the link shown in the terminal (usually `http://localhost:5173`).

## Environment Variables
Create a free account at [openweathermap.org](https://openweathermap.org), copy your key from the "API keys" page, and add it to `.env`:

```
VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
```

A new key can take up to two hours to activate. The `.env` file is listed in `.gitignore` and is never uploaded.

## Project Structure
```
src/
  components/   Navbar.jsx
  hooks/        useLocalStorage.js
  pages/        Home.jsx, About.jsx, Contact.jsx
  App.jsx       Routes
  main.jsx      Entry point
  index.css     All styles
```

## Author
Aarya Upreti, Model Institution of Technology