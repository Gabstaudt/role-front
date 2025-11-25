'use client'

import dynamic from "next/dynamic";
import type { LatLngExpression } from "leaflet"; 

const BaseMap = dynamic(
  () => import("@/components/map/BaseMap").then((mod) => mod.default),
  { ssr: false }
);

const Polyline = dynamic(
  () => import('react-leaflet').then((mod) => mod.Polyline),
  { ssr: false }
);

const TEST_ROUTE: LatLngExpression[] = [
  [-1.429304, -48.454042],
  [-1.433109, -48.456574],
  [-1.431388, -48.459046],
  [-1.427655, -48.456577],
  [-1.429304, -48.454042],
];

export default function MapPage() {
  const polylineOptions = {color: 'green', weight:5, opacity:0.8};
  return (
    <main className="min-h-screen p-4">
      <h1 className="text-xl font-semibold mb-4">
        Mapa – BB GreenCorridors
      </h1>
      <BaseMap>
        <Polyline pathOptions={polylineOptions} positions={TEST_ROUTE} /> 
      </BaseMap>
    </main>
  );
}