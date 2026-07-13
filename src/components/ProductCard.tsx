"use client";

import { useState } from "react";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const [isFavorite, setIsFavorite] = useState(Boolean(product.favorite));
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();

  function handleAdd() {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100">
      <button
        type="button"
        onClick={() => setIsFavorite((prev) => !prev)}
        aria-label={
          isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"
        }
        className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-sm"
      >
        <Heart
          size={15}
          className={isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-400"}
        />
      </button>

      {product.badge && (
        <span className="absolute left-2 top-2 z-10 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white">
          {product.badge}
        </span>
      )}

      <div className="aspect-square w-full overflow-hidden bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="truncate text-sm font-medium text-slate-800">
          {product.name}
        </p>
        <p className="text-sm font-semibold text-indigo-700">{product.unit}</p>
        {product.rating > 0 && (
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span>{product.rating}</span>
            <span>({product.reviews})</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleAdd}
          className="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-amber-600 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-700 active:scale-[0.98]"
        >
          <ShoppingCart size={14} />
          {justAdded ? "¡Añadido!" : "Añadir"}
        </button>
      </div>
    </div>
  );
}
