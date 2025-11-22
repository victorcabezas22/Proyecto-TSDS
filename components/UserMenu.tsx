import { User, Heart, LogOut, Settings, Calendar } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "./ui/sheet";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback } from "./ui/avatar";

interface UserMenuProps {
  onViewFavorites: () => void;
  onViewReservations: () => void;
  onLogout: () => void;
}

export function UserMenu({ onViewFavorites, onViewReservations, onLogout }: UserMenuProps) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/20 rounded-full"
        >
          <User className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent className="bg-white border-l-4 border-orange-300">
        <SheetHeader className="mb-6">
          <div className="flex items-center gap-4 mt-2">
            <Avatar className="h-16 w-16 border-4 border-orange-200">
              <AvatarFallback className="bg-gradient-to-br from-orange-400 to-red-400 text-white">
                JP
              </AvatarFallback>
            </Avatar>
            <div>
              <SheetTitle className="text-slate-800">Juan Pérez</SheetTitle>
              <SheetDescription className="text-slate-600 mt-1">juan@email.com</SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-2">
          {/* Favoritos */}
          <button
            onClick={onViewFavorites}
            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-orange-50 transition-colors border-2 border-transparent hover:border-orange-200"
          >
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Heart className="h-5 w-5 text-red-600" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="text-slate-800">Mis Favoritos</h4>
              <p className="text-slate-500">Restaurantes guardados</p>
            </div>
          </button>

          {/* Mis Reservas */}
          <button
            onClick={onViewReservations}
            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-orange-50 transition-colors border-2 border-transparent hover:border-orange-200"
          >
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <Calendar className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="text-slate-800">Mis Reservas</h4>
              <p className="text-slate-500">Reservas realizadas</p>
            </div>
          </button>

          {/* Configuración */}
          <button
            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-orange-50 transition-colors border-2 border-transparent hover:border-orange-200"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Settings className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="text-slate-800">Configuración</h4>
              <p className="text-slate-500">Ajustes de cuenta</p>
            </div>
          </button>

          <Separator className="my-4 bg-orange-100" />

          {/* Cerrar Sesión */}
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-red-50 transition-colors border-2 border-transparent hover:border-red-200"
          >
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <LogOut className="h-5 w-5 text-red-600" />
            </div>
            <div className="flex-1 text-left">
              <h4 className="text-red-700">Cerrar Sesión</h4>
              <p className="text-slate-500">Salir de tu cuenta</p>
            </div>
          </button>
        </div>

        {/* App Version */}
        <div className="absolute bottom-6 left-6 right-6">
          <p className="text-slate-400 text-center">ReservaYa v1.0.0</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
