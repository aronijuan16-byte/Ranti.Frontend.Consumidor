"use client";

import { User } from "lucide-react";
import BottomNav from "@/components/BottomNav";

export default function PerfilPage() {
  return (
    <div className="flex min-h-screen flex-col pb-24">
      <header className="px-4 pb-3 pt-4">
        <h1 className="text-lg font-bold text-slate-800">Perfil</h1>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <User size={28} />
        </span>
        <p className="text-base font-semibold text-slate-700">
          Aún no iniciaste sesión
        </p>
        <p className="text-sm text-slate-400">
          Esta sección está lista para conectarse a tu backend de usuarios.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
