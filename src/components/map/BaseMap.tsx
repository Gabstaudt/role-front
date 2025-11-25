'use client';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'leaflet/dist/images/marker-icon-2x.png',
  iconUrl: 'leaflet/dist/images/marker-icon.png',
  shadowUrl: 'leaflet/dist/images/marker-shadow.png',
});

import {
  MapContainer, 
  TileLayer,    
} from "react-leaflet";
import type { LatLngExpression } from "leaflet";

const BELEM_CENTER: LatLngExpression = [-1.455833, -48.503889];

interface BaseMapProps{
  children?: React.ReactNode;
}

export default function BaseMap({children}: BaseMapProps) {
  return (
    <div className="w-full h-[80vh]">
      <MapContainer
        center={BELEM_CENTER}
        zoom={13}
        scrollWheelZoom={true}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {children}
      </MapContainer>
    </div>
  );
}