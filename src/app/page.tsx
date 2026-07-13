"use client";

import Link from "next/link";
import { Bell, Search, ShoppingCart } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import {
  featuredProducts,
  popularCategories,
  quickSaleProducts,
} from "@/lib/data";

export default function InicioPage() {
  const { totalItems } = useCart();

  return (
    <div className="flex min-h-screen flex-col pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pb-3 pt-4">
        <button
          type="button"
          aria-label="Notificaciones"
          className="text-slate-500"
        >
          <Bell size={22} />
        </button>
        <h1 className="text-xl font-bold text-indigo-900">Marketplace</h1>
        <Link href="/carrito" className="relative text-slate-700">
          <ShoppingCart size={22} />
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-semibold text-white">
              {totalItems}
            </span>
          )}
        </Link>
      </header>

      {/* Search bar */}
      <div className="px-4 pb-4">
        <Link
          href="/busqueda"
          className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-sm ring-1 ring-slate-200"
        >
          <Search size={18} className="text-slate-400" />
          <span className="text-sm text-slate-400">Buscar productos...</span>
        </Link>
      </div>

      {/* Promo banner */}
      <div className="px-4 pb-5">
        <div className="relative overflow-hidden rounded-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=800&auto=format&fit=crop"
            alt="Oferta especial en lácteos"
            className="h-36 w-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-center gap-2 bg-black/35 px-5">
            <span className="w-fit rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-900">
              Oferta especial
            </span>
            <p className="text-lg font-bold text-white">
              Hasta 40% OFF en Lácteos
            </p>
            <button
              type="button"
              className="w-fit rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Comprar ahora
            </button>
          </div>
        </div>
      </div>

      {/* Popular categories */}
      <section className="px-4 pb-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-800">
            Categorías populares
          </h2>
          <button type="button" className="text-xs font-medium text-indigo-600">
            Ver todo
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-1">
          {popularCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className="flex shrink-0 flex-col items-center gap-1.5"
            >
              <span className="h-14 w-14 overflow-hidden rounded-full ring-1 ring-slate-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="text-[11px] text-slate-600">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="px-4 pb-6">
        <h2 className="mb-3 text-base font-semibold text-slate-800">
          Productos destacados
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Quick sale */}
      <section className="px-4 pb-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-slate-800">
              Venta Rápida
            </h2>
            <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-600">
              02:45:12
            </span>
          </div>
          <button type="button" className="text-xs font-medium text-indigo-600">
            Ver todo
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1">
          {quickSaleProducts.map((product) => (
            <div key={product.id} className="w-36 shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
