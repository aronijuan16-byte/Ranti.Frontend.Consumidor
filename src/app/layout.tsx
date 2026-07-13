import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Marketplace agropecuario: compra frutas, lácteos y ganado.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-slate-100 antialiased">
        <CartProvider>
          <div className="mx-auto flex min-h-screen max-w-md flex-col bg-slate-50 shadow-xl">
            <div className="flex-1">{children}</div>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
