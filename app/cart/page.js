import CartView from "./CartView";

export const metadata = {
  title: "Shopping Cart & Checkout",
  description: "Review items in your shopping cart and complete demo checkout.",
};

export default function CartPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <CartView />
    </main>
  );
}
