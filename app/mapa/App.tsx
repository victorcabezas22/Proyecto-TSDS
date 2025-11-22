import { useState } from "react";
// Los componentes LoginScreen y RegisterScreen ya no son necesarios
// para la navegación, ya que apuntamos a una vista placeholder.
// Si son utilizados en otras partes del código, se recomienda mantener el import,
// pero por simplicidad de esta tarea, los omitimos de la renderización principal.
// import { LoginScreen } from "./components/LoginScreen"; 
// import { RegisterScreen } from "./components/RegisterScreen"; 
import { MapScreen } from "./components/MapScreen";
import { RestaurantDetails } from "./components/RestaurantDetails";
import { QRConfirmation } from "./components/QRConfirmation";
import { FavoritesScreen } from "./components/FavoritesScreen";
import {
  ReservationsScreen,
  Reservation,
} from "./components/ReservationsScreen";
import { Toaster } from "./components/ui/sonner";

type Screen =
  // | "login" // Eliminado del tipo
  // | "register" // Eliminado del tipo
  | "map"
  | "details"
  | "qr"
  | "favorites"
  | "reservations"
  | "placeholder"; // AÑADIDO: Nueva vista temporal

export default function App() {
  const [currentScreen, setCurrentScreen] =
    useState<Screen>("map"); 
  const [selectedRestaurant, setSelectedRestaurant] = useState<
    number | null
  >(null);
  const [favorites, setFavorites] = useState<number[]>([1]); 
  const [reservations, setReservations] = useState<
    Reservation[]
  >([]);
  const [currentReservationData, setCurrentReservationData] =
    useState<{
      restaurantName: string;
      time: string;
      guests: number;
      items: Array<{
        name: string;
        quantity: number;
        price: number;
      }>;
      total: number;
    } | null>(null);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((fav) => fav !== id)
        : [...prev, id],
    );
  };

  const saveReservation = () => {
    if (currentReservationData) {
      const newReservation: Reservation = {
        id: Date.now().toString(),
        restaurantName: currentReservationData.restaurantName,
        date: "Hoy",
        time: currentReservationData.time,
        guests: currentReservationData.guests,
        items: currentReservationData.items,
        total: currentReservationData.total,
        status: "confirmed",
      };
      setReservations((prev) => [newReservation, ...prev]);
      setCurrentReservationData(null);
    }
  };

  return (
    <>
      <div className="min-h-screen">
        
        {/* VISTA VACÍA / PLACEHOLDER (La nueva pantalla de construcción) */}
        {currentScreen === "placeholder" && (
          <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center text-slate-500">
            <div className="text-8xl mb-4 text-orange-400">🚧</div>
            <h1 className="text-2xl font-bold mb-4 text-slate-700">¡Vista en Desarrollo!</h1>
            <p className="mb-8">Esta funcionalidad está siendo implementada por otro equipo. Por favor, vuelve más tarde.</p>
            <button 
                onClick={() => setCurrentScreen("map")} 
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-lg shadow-lg hover:from-orange-600 hover:to-red-600 transition-colors"
            >
                Volver al Mapa Principal
            </button>
          </div>
        )}

        {/* Eliminamos los bloques de login/register originales, 
            ya que el botón ahora navega al "placeholder". */}
        
        {currentScreen === "map" && (
          <MapScreen
            selectedRestaurant={selectedRestaurant}
            onSelectRestaurant={setSelectedRestaurant}
            onViewDetails={() => setCurrentScreen("details")}
            onViewFavorites={() =>
              setCurrentScreen("favorites")
            }
            onViewReservations={() =>
              setCurrentScreen("reservations")
            }
            // MODIFICACIÓN: Ambas funciones redirigen al placeholder
            onStartLogin={() => setCurrentScreen("placeholder")} 
            onCreateAccount={() => setCurrentScreen("placeholder")}
            
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "favorites" && (
          <FavoritesScreen
            onBack={() => setCurrentScreen("map")}
            onSelectRestaurant={(id) => {
              setSelectedRestaurant(id);
              setCurrentScreen("details");
            }}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {currentScreen === "details" && (
          <RestaurantDetails
            onBack={() => setCurrentScreen("map")}
            onShowQR={(reservationData) => {
              setCurrentReservationData(reservationData);
              setCurrentScreen("qr");
            }}
          />
        )}

        {currentScreen === "reservations" && (
          <ReservationsScreen
            onBack={() => setCurrentScreen("map")}
            reservations={reservations}
          />
        )}

        {currentScreen === "qr" && currentReservationData && (
          <QRConfirmation
            reservationData={currentReservationData}
            onBackToMap={() => {
              saveReservation();
              setCurrentScreen("map");
              setSelectedRestaurant(null);
            }}
          />
        )}
      </div>
      <Toaster position="top-center" richColors />
    </>
  );
}