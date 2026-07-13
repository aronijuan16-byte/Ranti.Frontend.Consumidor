"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { useCart } from "@/context/CartContext";

export default function CarritoPage() {
  const router = useRouter();
  const {
    items,
    incrementItem,
    decrementItem,
    removeItem,
    subtotal,
    shipping,
    tax,
    total,
  } = useCart();

  return (
    <div className="flex min-h-screen flex-col pb-24">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 pb-3 pt-4">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Volver"
          className="text-slate-700"
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Carrito de compra</h1>
      </header>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <p className="text-base font-semibold text-slate-700">
            Tu carrito está vacío
          </p>
          <p className="text-sm text-slate-400">
            Añade productos desde Inicio o Búsqueda para verlos aquí.
          </p>
          <Link
            href="/"
            className="mt-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Ir a comprar
          </Link>
        </div>
      ) : (
        <>
          {/* Cart items */}
          <section className="flex flex-col gap-3 px-4 pb-4">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-100"
              >
                <span className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </span>
                <div className="flex flex-1 flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-slate-800">
                      {product.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Quitar ${product.name}`}
                      className="text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-indigo-700">
                      S/ {(product.price * quantity).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => decrementItem(product.id)}
                        aria-label="Disminuir cantidad"
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-4 text-center text-xs font-semibold text-slate-700">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => incrementItem(product.id)}
                        aria-label="Aumentar cantidad"
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-600 shadow-sm"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Summary */}
          <section className="mx-4 mb-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100">
            <div className="flex items-center justify-between py-1 text-sm">
              <span className="text-slate-500">Total parcial</span>
              <span className="font-medium text-slate-700">
                S/ {subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between py-1 text-sm">
              <span className="text-slate-500">Envío</span>
              <span className="font-medium text-emerald-600">
                ${shipping.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between py-1 text-sm">
              <span className="text-slate-500">Impuesto</span>
              <span className="font-medium text-slate-700">
                ${tax.toFixed(2)}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
              <span className="text-sm font-semibold text-slate-800">Total</span>
              <span className="text-base font-bold text-indigo-700">
                S/ {total.toFixed(2)}
              </span>
            </div>
          </section>

          {/* Checkout button */}
          <div className="px-4 pb-2">
            <button
              type="button"
              className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-indigo-700"
            >
              Pasar por la caja &nbsp; S/{total.toFixed(2)}
            </button>
          </div>
        </>
      )}

      <BottomNav />
    </div>
  );
}
