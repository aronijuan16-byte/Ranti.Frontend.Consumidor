"use client";

import {
  Award,
  Bell,
  ChevronRight,
  CreditCard,
  MapPin,
  Package,
  ShieldCheck,
  Star,
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { currentUser } from "@/lib/data";

type MenuItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: typeof Package;
  iconBg: string;
  iconColor: string;
};

const accountItems: MenuItem[] = [
  {
    id: "pedidos",
    title: "Mis pedidos",
    subtitle: "Historia y seguridad",
    icon: Package,
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
  {
    id: "pago",
    title: "Métodos de pago",
    subtitle: "Tarjeta y billeteras almacenada",
    icon: CreditCard,
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
  },
  {
    id: "envio",
    title: "Direccion de envio",
    subtitle: "Hogar, Oficina y otros",
    icon: MapPin,
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
];

const securityItems: MenuItem[] = [
  {
    id: "notificaciones",
    title: "Configuracion de notificaciones",
    subtitle: "",
    icon: Bell,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    id: "seguridad",
    title: "Seguridad y contraseña",
    subtitle: "",
    icon: ShieldCheck,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
];

function MenuRow({ item, showDivider }: { item: MenuItem; showDivider: boolean }) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      className={`flex w-full items-center gap-3 py-3 text-left ${
        showDivider ? "border-b border-slate-100" : ""
      }`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
      >
        <Icon size={18} />
      </span>
      <span className="flex-1">
        <span className="block text-sm font-semibold text-slate-800">
          {item.title}
        </span>
        {item.subtitle && (
          <span className="block text-xs text-slate-400">{item.subtitle}</span>
        )}
      </span>
      <ChevronRight size={18} className="shrink-0 text-slate-300" />
    </button>
  );
}

export default function PerfilPage() {
  const { name, membership, avatar, stats } = currentUser;

  return (
    <div className="flex min-h-screen flex-col pb-24">
      <header className="px-4 pb-3 pt-4">
        <h1 className="text-lg font-bold text-slate-400">Perfil</h1>
      </header>

      {/* Avatar + name */}
      <section className="flex flex-col items-center gap-3 px-4 pb-6 pt-2">
        <div className="relative">
          <span className="block h-24 w-24 overflow-hidden rounded-full ring-4 ring-white shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatar}
              alt={name}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="absolute -right-1 bottom-0 flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-white ring-2 ring-white">
            <Award size={14} />
          </span>
        </div>

        <h2 className="text-xl font-bold text-slate-900">{name}</h2>

        <span className="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
          <Star size={12} className="fill-amber-500 text-amber-500" />
          {membership}
        </span>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-3 px-4 pb-6">
        <div className="flex flex-col items-center gap-0.5 rounded-2xl bg-white py-4 shadow-sm ring-1 ring-slate-100">
          <span className="text-lg font-bold text-indigo-600">
            {stats.points.toLocaleString("es-PE")}
          </span>
          <span className="text-[11px] text-slate-400">puntos</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 rounded-2xl bg-white py-4 shadow-sm ring-1 ring-slate-100">
          <span className="text-lg font-bold text-emerald-600">
            {stats.orders}
          </span>
          <span className="text-[11px] text-slate-400">pedidos</span>
        </div>
        <div className="flex flex-col items-center gap-0.5 rounded-2xl bg-white py-4 shadow-sm ring-1 ring-slate-100">
          <span className="text-lg font-bold text-amber-700">
            {stats.saved}
          </span>
          <span className="text-[11px] text-slate-400">guardados</span>
        </div>
      </section>

      {/* Mi cuenta */}
      <section className="px-4 pb-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">
          Mi cuenta
        </h3>
        <div className="rounded-2xl bg-white px-4 shadow-sm ring-1 ring-slate-100">
          {accountItems.map((item, index) => (
            <MenuRow
              key={item.id}
              item={item}
              showDivider={index < accountItems.length - 1}
            />
          ))}
        </div>
      </section>

      {/* Configuracion y seguridad */}
      <section className="px-4 pb-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-800">
          Configuracion y seguridad
        </h3>
        <div className="rounded-2xl bg-white px-4 shadow-sm ring-1 ring-slate-100">
          {securityItems.map((item, index) => (
            <MenuRow
              key={item.id}
              item={item}
              showDivider={index < securityItems.length - 1}
            />
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
