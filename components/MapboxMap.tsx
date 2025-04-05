'use client';
import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import '../styles/mapbox.css';
import demoItinerary from '../data/demoItinerary';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

interface ItineraryStop {
  name: string;
  type: string;
  lat: number;
  lng: number;
  time: string;
}

const MapboxMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || demoItinerary.length === 0) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [demoItinerary[0].lng, demoItinerary[0].lat],
      zoom: 13,
    });

    map.current.addControl(new mapboxgl.NavigationControl());

    const addMarkers = (durations: string[]) => {
      demoItinerary.forEach((stop, index) => {
        const el = document.createElement('div');
        el.className = 'custom-marker';
        el.innerText = `${index + 1}`;

        const nextLegInfo = durations[index]
          ? `<div><strong>Time to next stop:</strong> ${durations[index]}</div>`
          : '';

        const popupHtml = `
          <div class="popup-content">
            <strong>${stop.name}</strong><br/>
            <em>Scheduled at: ${stop.time}</em><br/>
            ${nextLegInfo}
          </div>
        `;

        new mapboxgl.Marker(el)
          .setLngLat([stop.lng, stop.lat])
          .setPopup(new mapboxgl.Popup().setHTML(popupHtml))
          .addTo(map.current!);
      });
    };

    const drawOptimizedRoute = async () => {
      const coordinates = demoItinerary.map((stop) => `${stop.lng},${stop.lat}`).join(';');

      const url = `https://api.mapbox.com/optimized-trips/v1/mapbox/driving/${coordinates}?geometries=geojson&overview=full&roundtrip=false&source=first&destination=last&steps=true&access_token=${mapboxgl.accessToken}`;

      const res = await fetch(url);
      const data = await res.json();

      const route = data.trips?.[0]?.geometry;
      const legs = data.trips?.[0]?.legs;

      const durations = legs?.map((leg: any) => {
        const min = Math.round(leg.duration / 60);
        return `${min} min`;
      });

      if (route) {
        if (map.current!.getSource('optimizedRoute')) {
          (map.current!.getSource('optimizedRoute') as mapboxgl.GeoJSONSource).setData({
            type: 'Feature',
            geometry: route,
            properties: {},
          });
        } else {
          map.current!.addSource('optimizedRoute', {
            type: 'geojson',
            data: {
              type: 'Feature',
              geometry: route,
              properties: {},
            },
          });

          map.current!.addLayer({
            id: 'optimizedRoute',
            type: 'line',
            source: 'optimizedRoute',
            layout: {
              'line-join': 'round',
              'line-cap': 'round',
            },
            paint: {
              'line-color': '#3b82f6',
              'line-width': 4,
            },
          });
        }

        addMarkers(durations || []);
      }
    };

    map.current.on('load', async () => {
      await drawOptimizedRoute();
    });

    return () => map.current?.remove();
  }, []);

  return <div ref={mapContainer} className="map-container" />;
};

export default MapboxMap;
