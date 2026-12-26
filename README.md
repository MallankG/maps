# Maps: Itinerary Route Viewer

A Next.js page that shows a one-day city itinerary on a map: numbered stops, the best order to visit them, and the travel time between stops.

It uses a sample day in Mumbai (Gateway of India, Kala Ghoda, Marine Drive and more), stored in `data/demoItinerary.tsx`.

## What it does

- Itinerary list: each stop with its planned time.
- Mapbox map: numbered markers for every stop and a driving route drawn through them. The route comes from the Mapbox Optimization API, which finds a good visiting order between a fixed first and last stop. Click a marker to see its time and the minutes to the next stop.
- Google Maps route: a second map that asks the Google Directions API for a public transit route between two points, with A and B markers and the trip time in a popup.
- `GET /api/itinerary`: returns the sample itinerary as JSON.

## Stack

- Next.js 15 (App Router, Turbopack in dev), React 19, TypeScript
- Mapbox GL JS and the Mapbox Optimization API
- Google Maps JavaScript API (`@googlemaps/js-api-loader`) with the Directions service
- Tailwind CSS 4

## Setup and run

```bash
npm install
npm run dev      # http://localhost:3000
```

Create `.env.local` with your own keys:

```
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Project structure

```
app/
  page.tsx                 renders ItineraryMap
  api/itinerary/route.tsx  GET: sample itinerary as JSON
components/
  ItineraryMap.tsx         page layout: list + Mapbox map + Google route map
  ItineraryList.tsx        list of stops and times
  MapView.tsx              loads MapboxMap only in the browser
  MapboxMap.tsx            markers, optimized route, travel times
  GoogleRouteMap.tsx       Google transit route between two points
data/demoItinerary.tsx     sample stops (name, type, lat, lng, time)
styles/mapbox.css          marker and popup styles
```

## Why

A trip plan is easier to follow when you can see it. I wanted to turn a list of places and times into a map that shows the order to visit them and how long each hop takes.

## What I learned

- Drawing GeoJSON routes and custom HTML markers with Mapbox GL JS.
- Using the Mapbox Optimization API to order stops and read travel time per leg.
- Loading Google Maps on demand and asking the Directions service for transit routes.
- Loading a map library only in the browser with Next.js `dynamic(..., { ssr: false })`, because it needs `window`.

## License

MIT License with Claude Restriction. See [LICENSE](LICENSE).
