import { useApp } from "../context/AppContext";

export default function Navbar({ page, navigate, openCart }) {
  const { state, dispatch } = useApp();
  const cartTotal = state.cart.reduce((a, c) => a + c.qty, 0);
  const initials = state.user?.name.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();

  return (
    <nav className="bg-[#0F1923] text-white px-6 h-16 flex items-center justify-between sticky top-0 z-50">
      <div
        className="text-2xl font-extrabold tracking-tight cursor-pointer"
        onClick={() => navigate("shop")}
      >
        Shop<span className="text-[#F5A623]">Wave</span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("shop")}
          className={`text-sm font-medium px-3 py-1.5 rounded-lg transition ${page === "shop" ? "bg-[#1a2635]" : "hover:bg-[#1a2635]"}`}
        >
          Shop
        </button>
        {state.cart.length > 0 && (
          <button
            onClick={() => navigate("checkout")}
            className={`text-sm font-medium px-3 py-1.5 rounded-lg transition ${page === "checkout" ? "bg-[#1a2635]" : "hover:bg-[#1a2635]"}`}
          >
            Checkout
          </button>
        )}
        {state.user ? (
          <div
            className="w-8 h-8 rounded-full bg-[#1a2635] border border-white/20 flex items-center justify-center text-xs font-bold text-[#F5A623] cursor-pointer"
            onClick={() => { dispatch({ type: "LOGOUT" }); }}
            title={`Sign out (${state.user.name})`}
          >
            {initials}
          </div>
        ) : (
          <button
            onClick={() => navigate("auth", "login")}
            className="text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-[#1a2635] transition"
          >
            Sign In
          </button>
        )}
        <button
          onClick={openCart}
          className="bg-[#F5A623] text-[#0F1923] font-bold text-sm px-4 py-1.5 rounded-lg flex items-center gap-2 hover:bg-[#e8951a] transition"
        >
          🛒 Cart
          <span className="bg-[#0F1923] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
            {cartTotal}
          </span>
        </button>
      </div>
    </nav>
  );
}