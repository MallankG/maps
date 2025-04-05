import mapboxgl from 'mapbox-gl';

export const fetchRoute = async (itinerary: any[], map: mapboxgl.Map) => {
  if (itinerary.length < 2) return;

  const coords = itinerary.map(p => `${p.lng},${p.lat}`).join(';');
  const res = await fetch(
    `https://api.mapbox.com/directions/v5/mapbox/driving/${coords}?geometries=geojson&overview=full&access_token=${mapboxgl.accessToken}`
  );
  const data = await res.json();
  const route = data.routes[0];

  map.addSource('route', {
    type: 'geojson',
    data: {
      type: 'Feature',
      properties: {},
      geometry: route.geometry,
    },
  });

  map.addLayer({
    id: 'route',
    type: 'line',
    source: 'route',
    layout: {
      'line-join': 'round',
      'line-cap': 'round',
    },
    paint: {
      'line-color': '#3b82f6',
      'line-width': 5,
    },
  });
};
