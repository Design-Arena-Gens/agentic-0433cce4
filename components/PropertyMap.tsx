"use client";

import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

const icon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function PropertyMap({ properties, userPosition }: { properties: any[]; userPosition: [number, number] | null }) {
  const center: [number, number] = userPosition ?? [27.7172, 85.3240];

  useEffect(() => {
    // Ensure map tiles render well in mobile viewport
  }, []);

  return (
    <div className="h-[calc(100%-120px)]">
      <MapContainer center={center} zoom={7} scrollWheelZoom className="w-full h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {userPosition && (
          <CircleMarker center={userPosition} radius={8} pathOptions={{ color: '#2563eb' }} />
        )}
        {properties.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={icon}>
            <Popup>
              <div className="space-y-1">
                <div className="font-semibold">{p.title}</div>
                <div className="text-himal-700 font-medium">{p.price}</div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
