'use client';
import { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

interface RouteProps {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
}

const GoogleRouteMap = ({ origin, destination }: RouteProps) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initMap = async () => {
      const loader = new Loader({
        apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
        version: 'weekly',
        libraries: ['places'],
      });

      const google = await loader.load();

      const map = new google.maps.Map(mapRef.current as HTMLDivElement, {
        center: origin,
        zoom: 13,
      });

      const directionsService = new google.maps.DirectionsService();
      const directionsRenderer = new google.maps.DirectionsRenderer({
        suppressMarkers: true,
        polylineOptions: {
          strokeColor: '#007bff',
          strokeWeight: 5,
        },
      });

      directionsRenderer.setMap(map);

      directionsService.route(
        {
          origin,
          destination,
          travelMode: google.maps.TravelMode.TRANSIT, // Best for auto multimodal (bus/train/walk)
          provideRouteAlternatives: false,
        },
        (result, status) => {
          if (status === 'OK' && result?.routes?.[0]) {
            directionsRenderer.setDirections(result);

            const leg = result.routes[0].legs[0];

            // Origin marker
            new google.maps.Marker({
              position: leg.start_location,
              map,
              label: 'A',
              title: 'Start',
            });

            // Destination marker
            const endMarker = new google.maps.Marker({
              position: leg.end_location,
              map,
              label: 'B',
              title: 'Destination',
            });

            // Popup with travel time
            const infoWindow = new google.maps.InfoWindow({
              content: `<div style="font-size: 14px; font-weight: 500;">🕒 ${leg.duration.text}</div>`,
            });

            infoWindow.open(map, endMarker);
          } else {
            console.error('Directions request failed:', status);
          }
        }
      );
    };

    initMap();
  }, [origin, destination]);

  return <div ref={mapRef} className="w-full h-[500px] rounded-xl shadow" />;
};

export default GoogleRouteMap;
