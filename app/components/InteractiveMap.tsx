"use client";

import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function InteractiveMap() {
  const position: [number, number] = [51.505, -0.09]; // Coordenadas de ejemplo (Londres)

  // --- INICIO DE LA CORRECCIÓN ---
  // Este useEffect se ejecuta solo en el cliente, después de que el componente se monta.
  // Esto evita errores de SSR con la librería Leaflet.
  useEffect(() => {
    (async () => {
      const L = (await import("leaflet")).default;
      // Configura manualmente las rutas para los íconos de marcador por defecto.
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: (await import("leaflet/dist/images/marker-icon-2x.png"))
          .default.src,
        iconUrl: (await import("leaflet/dist/images/marker-icon.png")).default
          .src,
        shadowUrl: (await import("leaflet/dist/images/shadow.png")).default.src,
      });
    })();
  }, []);
  // --- FIN DE LA CORRECCIÓN ---

  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>Un marcador de ejemplo.</Popup>
      </Marker>
    </MapContainer>
  );
}
