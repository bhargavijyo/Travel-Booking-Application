# TravelGo – Travel & Hotel Booking Application

TravelGo is a complete React travel booking application for exploring destinations, viewing hotel listings, checking live destination weather, booking trips, and managing saved bookings. It is built as a portfolio-ready frontend project that demonstrates modern React concepts and real-world UI patterns.

## Features

- Responsive landing page with travel hero search
- Destination listing with search and category filtering
- Nested destination detail pages with live weather data
- Hotel listing with search, location filtering, and sorting
- Hotel detail pages with room information and amenities
- Booking form with real validation and booking ID generation
- Global booking state using Context API and useReducer
- LocalStorage persistence for booking data
- My Bookings page with cancel booking support
- Contact form with validation and confirmation message
- 404 page for invalid routes
- Netlify-ready deployment configuration

## Technologies

- React
- JavaScript
- React Router DOM
- Vite
- CSS
- Open-Meteo API

## React Concepts Demonstrated

- React components and props
- useState for search, filters, and forms
- useEffect for API calls and storage sync
- useRef for form focus and search input control
- useId for accessible form field IDs
- useContext for global booking state
- useReducer for booking actions like add and cancel
- `useSearchParams` and `useNavigate` for URL-driven filters and navigation
- `useParams` and nested routing for dynamic detail pages
- Reusable UI components and custom hooks

## API

The destination detail pages use the Open-Meteo API to display current weather data for each destination using latitude and longitude coordinates. No API key is required.

## Installation

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

This project is ready for Netlify deployment.

1. Push the project to GitHub.
2. Create a new site on Netlify.
3. Connect the repository.
4. Use the following settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add a `public/_redirects` file with:

```text
/* /index.html 200
```

## GitHub

Add your GitHub repository URL here:

```text
https://github.com/your-username/travelgo
```

## Live Demo

Add your Netlify deployment URL here:

```text
https://earnest-kringle-7478b6.netlify.app/
```

## Important

This project is an educational frontend application. It does not process real payments or create actual bookings, and it keeps demo booking data in the browser using localStorage.
