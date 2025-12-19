# CarMarket - Second Hand Car Marketplace

A modern, responsive marketplace for buying and selling pre-owned cars built with React, Tailwind CSS, and Framer Motion.

## Features

- 🚗 **Browse Cars** - Search and filter through verified car listings
- ✅ **Verified Listings** - Quality-checked cars with accurate details
- 🔍 **Smart Search & Filters** - Filter by brand, price, fuel type, transmission, year, and mileage
- 🌙 **Dark Mode** - Premium dark theme with automotive-inspired colors
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🎬 **Smooth Animations** - Premium animations powered by Framer Motion
- 📸 **High-Quality Gallery** - Immersive car viewing experience

## Tech Stack

- ⚛️ React JS
- 🎨 Tailwind CSS
- 🎬 Framer Motion
- 🌙 Custom Dark Mode Theme
- 📱 Fully Responsive Design

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Color Theme

### Dark Mode
- Background: `#121212` (Dark Gray)
- Primary Accent: `#E63946` (Racing Red)
- Secondary Accent: `#4CC9F0` (Electric Blue)
- Text: `#E5E7EB` (Soft White)

### Light Mode
- Background: `#F9FAFB`
- Primary: `#1F2937` (Charcoal)
- Accent: `#E63946`
- Cards: `#FFFFFF`
- Border: `#E5E7EB`

## Pages

- **Home** - Hero section, features, and featured cars
- **Browse Cars** - Search and filter cars with advanced filters
- **Car Details** - Detailed view of individual cars
- **Sell Your Car** - Form to list your car for sale
- **About Us** - Information about the platform
- **Contact** - Contact form and information
- **Login/Register** - User authentication

## Project Structure

```
src/
├── components/     # Reusable components (Navbar, Footer, CarCard, etc.)
├── pages/         # Page components
├── hooks/         # Custom React hooks (useDarkMode)
├── data/          # Sample data (cars.js)
└── App.jsx        # Main app component with routing
```

## License

MIT
