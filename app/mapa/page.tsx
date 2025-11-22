import React from "react";
import Link from "next/link";

export default function MapaPage() {
  return (
    <main style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Página del Mapa</h1>
      <p>Esta sección está en construcción.</p>
      <Link href="/" style={{ marginTop: "1rem", display: "block" }}>
        Volver al Inicio
      </Link>
    </main>
  );
}
