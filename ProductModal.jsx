import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function ProductModal({ product, onClose }) {
  const { state, dispatch, toast } = useApp();
  const [qty, setQty] = useState(1);
  const inCart = state.cart.find(c => c.id === product.id);

  function handleAdd() {
    dispatch({ type: "ADD_TO_CART", id: product.id, qty });
    toast(`${product.name} added to cart`);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-7xl relative">
          {product.emoji}
          <button onClick={onClose} className="absolute top-3 right-3 bg-white/90 w-8 h-8 rounded-full text-lg font-bold hover:bg-gray-100">✕</button>
        </div>
        <div className="p-5">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{product.cat}</div>
          <h2 className="text-xl font-extrabold mb-2">{product.name}</h2>
          <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
            <span className="text-[#F5A623]">★</span> {product.rating}
            <span className="text-gray-400">({product.reviews.toLocaleString()} reviews)</span>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">{product.desc}</p>
          <div className="text-2xl font-extrabold text-[#0F1923] mb-4">${product.price.toFixed(2)}</div>
          <div className="flex items-center gap-3">
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 text-lg hover:bg-gray-50">−</button>
              <span className="px-4 py-2 text-sm font-semibold">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 text-lg hover:bg-gray-50">+</button>
            </div>
            <button onClick={handleAdd} className="flex-1 bg-[#F5A623] text-[#0F1923] font-bold py-2.5 rounded-lg hover:bg-[#e8951a] transition">
              {inCart ? "Update Cart" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}