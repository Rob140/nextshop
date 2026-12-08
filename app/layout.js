import Link from "next/link";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "NextShop — Modern Next.js 16 E-Commerce Storefront",
    template: "%s | NextShop",
  },
  description:
    "Full-featured Next.js 16 portfolio storefront showcasing optional catch-all routing, URL search/filter/sort/pagination, Cache Components, and useReducer + useContext cart management.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Client Context Provider wrapping Server Component {children} */}
        <CartProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p>NextShop Portfolio — Built with Next.js 16, React 19 &amp; DummyJSON API</p>
              <nav aria-label="Footer" className="flex items-center gap-4">
                <Link href="/shop" className="hover:underline">Catalog</Link>
                <Link href="/shop/electronics" className="hover:underline">Electronics</Link>
                <Link href="/cart" className="hover:underline">Shopping Cart</Link>
              </nav>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
