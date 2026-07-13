"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingCart, Star, X } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { useCart } from "@/context/CartContext";
import {
  recentSearches as initialRecentSearches,
  searchCategories,
  trendingProducts,
} from "@/lib/data";

export default function BusquedaPage() {
  const { totalItems, addToCart } = useCart();
  const [query, setQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState(initialRecentSearches);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredTrending = useMemo(() => {
    if (!query.trim()) return trendingProducts;
    return trendingProducts.filter((item) =>
      item.name.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [query]);

  function handleClearRecent() {
    setRecentSearches([]);
  }

  function handleRecentClick(term: string) {
    setQuery(term);
  }

  return (
    <div className="flex min-h-screen flex-col pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-4 pb-3 pt-4">
        <button type="button" aria-label="Menú" className="text-slate-700">
          <Menu size={22} />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Buscar</h1>
        <Link href="/carrito" className="relative text-slate-700">
          <ShoppingCart size={22} />
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-semibold text-white">
              {totalItems}
            </span>
          )}
        </Link>
      </header>

      {/* Search input */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 shadow-sm ring-1 ring-slate-200">
          <Search size={18} className="text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar en Mercado..."
            className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpiar búsqueda"
              className="text-slate-400"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Recent searches */}
      {recentSearches.length > 0 && (
        <section className="px-4 pb-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Búsquedas recientes
            </h2>
            <button
              type="button"
              onClick={handleClearRecent}
              className="text-xs font-medium text-amber-600"
            >
              Borrar
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleRecentClick(term)}
                className="rounded-full bg-slate-200/70 px-3 py-1.5 text-xs font-medium text-slate-600"
              >
                {term}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Popular categories grid */}
      <section className="px-4 pb-6">
        <h2 className="mb-3 text-sm font-semibold text-slate-800">
          Categorías populares
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {searchCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setActiveCategory((prev) =>
                    prev === category.id ? null : category.id
                  )
                }
                className={`flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 transition-all ${
                  isActive
                    ? "ring-2 ring-indigo-500"
                    : "ring-slate-100"
                }`}
              >
                <span
                  className="h-9 w-9 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-sm font-medium text-slate-700">
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Trends */}
      <section className="px-4 pb-6">
        <h2 className="mb-3 text-sm font-semibold text-slate-800">
          Tendencias
        </h2>
        <div className="flex flex-col gap-4">
          {filteredTrending.length === 0 && (
            <p className="text-sm text-slate-400">
              No se encontraron resultados para &ldquo;{query}&rdquo;.
            </p>
          )}
          {filteredTrending.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100"
            >
              <div className="relative h-40 w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
                {item.tag && (
                  <span className="absolute left-2 top-2 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold text-slate-800">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {item.description}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-amber-700">
                      S/ {item.price.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      <span>{item.rating}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: item.id,
                        name: item.name,
                        unit: `S/ ${item.price.toFixed(2)}`,
                        price: item.price,
                        rating: item.rating,
                        reviews: 0,
                        image: item.image,
                      })
                    }
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Añadir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
