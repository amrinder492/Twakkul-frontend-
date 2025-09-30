'use client';

import { useEffect, useState } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { GOOGLE_API_KEY } from '@/lib/constants';

const apiKey = `${GOOGLE_API_KEY}`; // Replace with your API Key

console.log(GOOGLE_API_KEY);

interface LatLng {
    lat: number;
    lng: number;
  }

export default function MapPicker({ onSelect, listLocation }: { onSelect: (lat: number, lng: number) => void, listLocation?: LatLng | null }) {

  const [marker, setMarker] = useState<{ lat: number; lng: number } | null>(null);
  const [markerPosition, setMarkerPosition] = useState<LatLng>(); // Dubai coordinates initially
  const [zoom, setZoom] = useState(10);

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (event.latLng) {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();
      setMarker({ lat, lng });
      onSelect(lat, lng);
    }
  };
  
  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMarkerPosition({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting location:", error);
          if(listLocation){
            setMarkerPosition(listLocation)
          } else {
            setMarkerPosition({ lat: 25.276987, lng: 55.296249 })
          }
        }
      );
    } else {
      if(listLocation){
        setMarkerPosition(listLocation)
      } else {
        setMarkerPosition({ lat: 25.276987, lng: 55.296249 })
      }
      console.error("Geolocation is not supported by this browser.");
    }

  }, []);

  const handleMarkerDragEnd = (e:google.maps.MapMouseEvent) => {
    if(!e.latLng) return
    const newPos: LatLng = {
      lat: e.latLng.lat(),
      lng: e.latLng.lng(),
    };
    setMarkerPosition(newPos);
  };

  const handleMapZoomClick = () => {
    const newZoom = zoom < 12 ? zoom + 1 : zoom; // Limit zoom to 18 (or whichever max you prefer)
    setZoom(newZoom); // Update zoom state
  };

  return (
    <LoadScript 
    googleMapsApiKey={apiKey}
    onError={(e) => console.error("LoadScript error:", e)}
    onLoad={() => console.log("Google Maps script loaded")}

    >
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '400px' }}
        center={markerPosition}
        zoom={10}
        onClick={handleMapZoomClick}
        onDblClick={handleMapClick}
      >
        {marker && <Marker 
        position={marker} 
        draggable={true}
        onDragEnd={handleMarkerDragEnd}
        />}
      </GoogleMap>
    </LoadScript>
  );
}
