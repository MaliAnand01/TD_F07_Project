# WanderSync - Global Travel Explorer

WanderSync is a premium, client-side web application designed to resolve information fragmentation for international travelers. It integrates cultural details, real-time meteorological conditions, local attractions exploration, expense budgeting, and multi-day itinerary scheduling into a unified, glassmorphic single-page experience.

---

## 🚀 Key Features

*   **Global Destination Search:** Quickly lookup countries by name, region, or capital with responsive grid previews.
*   **Country Profiles:** Review official languages, populations, flags, and currency structures.
*   **Meteorological Intelligence:** Check live temperatures, humidity, wind speeds, and a 5-day / 3-hour forecast for destinations.
*   **Attraction Explorer:** Inspect historical sites, cultural monuments, and landmarks with exact coordinates.
*   **Trip Planner & Wishlist:** Pin favorite destinations and build sequential day-by-day itineraries.
*   **Client-Side Expense Budgeting:** Record transit, lodging, food, and activity items against a customized daily budget cap, complete with reactive indicators when limits are exceeded.
*   **Local Storage Persistence:** Save all trip wishlists, schedules, and expense trackers directly in the browser's `localStorage` across page updates.

---

## 🛠 Tech Stack

*   **Framework:** React 19 (Hooks, Context API for global state management)
*   **Build Tool:** Vite (v8) for fast Hot Module Replacement (HMR)
*   **Styling:** Tailwind CSS (v4) & custom glassmorphism styles
*   **Routing:** React Router Dom (v7) for SPA client-side routes
*   **Icons:** Lucide React icons

---

## 📦 Getting Started

### 1. Installation
Navigate to the `smartTourism` directory and install the necessary dependencies:
```bash
npm install
```

### 2. Run Locally
Launch the fast local development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to inspect the application.

### 3. Production Build
Compile production-ready static assets into the `/dist` directory:
```bash
npm run build
```

---

## 🔑 Environment Configuration

By default, the application runs on structured mock datasets mapped in `/src/data/` for demo purposes. 

To connect the application to live endpoints, create a `.env` file in the `/smartTourism/` directory and supply credentials for meteorological and landmark queries:

```env
# OpenWeatherMap API Key (Get at https://openweathermap.org/api)
VITE_WEATHER_API_KEY=your_openweathermap_key

# OpenTripMap API Key (Get at https://opentripmap.io/product)
VITE_OPENTRIPMAP_API_KEY=your_opentripmap_key
```

---

## 💾 Storage Architecture
WanderSync does not use external database backends to ensure speed and offline capabilities. The browser's `localStorage` handles all data serialization:
*   `st_wishlist`: Stores favorite countries.
*   `st_itinerary`: Tracks day-by-day event plans.
*   `st_budget`: Saves expense items and limit caps.
*   To start fresh, head to the **Profile** tab and click the **Danger Zone - Clear All Data** button.
