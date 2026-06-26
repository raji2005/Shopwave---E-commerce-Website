import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import Checkout from "./pages/Checkout";
import Auth from "./pages/Auth";
import Success from "./pages/Success";
import CartDrawer from "./components/CartDrawer";
import Toast from "./components/Toast";

export default function App() {
  const [page, setPage] = useState("shop");
  const [cartOpen, setCartOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  function navigate(p, mode) {
    if (p === "auth" && mode) setAuthMode(mode);
    setPage(p);
    setCartOpen(false);
    window.scrollTo(0, 0);
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-[#f7f8fb]">
        <Navbar
          page={page}
          navigate={navigate}
          openCart={() => setCartOpen(true)}
        />
        <main className="max-w-6xl mx-auto px-4 py-6">
          {page === "shop"       && <Shop navigate={navigate} />}
          {page === "checkout"   && <Checkout navigate={navigate} />}
          {page === "auth"       && <Auth mode={authMode} navigate={navigate} />}
          {page === "success"    && <Success navigate={navigate} />}
        </main>
        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          navigate={navigate}
        />
        <Toast />
      </div>
    </AppProvider>
  );
}