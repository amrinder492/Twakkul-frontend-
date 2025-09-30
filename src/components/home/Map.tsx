"use client"

import React, { useState } from 'react';
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';
import { GOOGLE_API_KEY } from '@/lib/constants';

interface LocProps {
  id: number
  position:{
    lat: number
    lng: number
  }
  info: string
}

const locations: LocProps[] = [
  {
    id: 1,
    position: { lat: 25.276987, lng: 55.296249 }, // Dubai
    info: 'Dubai - Main Office'
  },
  {
    id: 2,
    position: { lat: 24.453884, lng: 54.3773438 }, // Abu Dhabi
    info: 'Abu Dhabi - Branch Office'
  },
  {
    id: 3,
    position: { lat: 25.2048, lng: 55.2708 }, // Near Dubai
    info: 'Warehouse Location'
  }
];

const apiKey = `${GOOGLE_API_KEY}`; 

const MapComponent = () => {
  const [zoom, setZoom] = useState(8);
  const [selected, setSelected] = useState<LocProps | null>(null);

  const center = locations[0].position; // Start centered on the first location

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '500px' }}
        center={center}
        zoom={zoom}
        onClick={() => setZoom((prev) => (prev < 18 ? prev + 1 : prev))}
      >
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            position={loc.position}
            onClick={() => setSelected(loc)}
          />
        ))}

        {selected && (
          <InfoWindow
            position={selected.position}
            onCloseClick={() => setSelected(null)}
          >
            <div>
              <h3>{selected.info}</h3>
              <p>More info or actions can go here.</p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapComponent;
