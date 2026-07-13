"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/busqueda", label: "Búsqueda", icon: Search },
  { href: "/carrito", label: "Carrito", icon: ShoppingCart },
  { href: "/perfil", label: "Perfil", icon: User },
];

export default function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  return (
    <nav className="sticky bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-md items-center justify-between px-6 py-2">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          const isCart = href === "/carrito";

          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-1 px-2 py-1"
              aria-current={isActive ? "page" : undefined}
            >
              <span
                className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-slate-400"
                }`}
              >
                <Icon size={20} strokeWidth={2} />
                {isCart && totalItems > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-semibold text-white">
                    {totalItems}
                  </span>
                )}
              </span>
              <span
                className={`text-[11px] font-medium ${
                  isActive ? "text-indigo-600" : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
