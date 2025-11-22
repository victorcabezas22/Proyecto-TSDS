import React from "react";
import LoginForm from "./components/loginForm";
import Link from "next/link";
import MapMarkerIcon from "./components/MapMarkerIcon";

export default function Home() {
  return (
    <main className="register-page">
      <div className="register-card">
        <div className="card-top">
          <MapMarkerIcon />
          <h2>Iniciar Sesión</h2>
          <p className="subtitle">Bienvenido de vuelta</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
