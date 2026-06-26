import { useApp } from "../context/AppContext";

export default function ProductCard({ product, onClick }) {
  const { state, dispatch, toast } = useApp();
  const inCart = state.cart.find(c => c.id === product.id);

  function handleAdd(e) {
    e.stopPropagation();
    dispatch({ type: "ADD_TO_CART", id: product.id });
    toast(`${product.name} added to cart`);
  }

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden cursor-pointer transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-5xl">
        {product.emoji}
      </div>
      <div className="p-3.5">
        {product.badge && (
          <span className="bg-[#F5A623] text-[#0F1923] text-xs font-bold px-2 py-0.5 rounded mb-1.5 inline-block">
            {product.badge}
          </span>
        )}
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{product.cat}</div>
        <div className="text-sm font-bold leading-snug mb-1.5">{product.name}</div>
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
          <span className="text-[#F5A623]">★</span>
          {product.rating}
          <span className="text-gray-400">({product.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-extrabold text-[#0F1923]">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAdd}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
              inCart
                ? "bg-green-500 text-white"
                : "bg-[#0F1923] text-white hover:bg-[#F5A623] hover:text-[#0F1923]"
            }`}
          >
            {inCart ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}