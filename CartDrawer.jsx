import { useApp } from "../context/AppContext";
import { PRODUCTS } from "../data/products";

export default function CartDrawer({ open, onClose, navigate }) {
  const { state, dispatch } = useApp();

  const sub = state.cart.reduce((a, c) => {
    const p = PRODUCTS.find(x => x.id === c.id);
    return a + p.price * c.qty;
  }, 0);
  const ship = sub > 75 ? 0 : 5.99;
  const tax = sub * 0.08;
  const total = sub + ship + tax;

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />}
      <div className={`fixed right-0 top-0 bottom-0 w-96 max-w-[95vw] bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="px-5 py-4 border-b flex items-center justify-between">
          <h2 className="font-extrabold text-lg">Your Cart ({state.cart.reduce((a, c) => a + c.qty, 0)})</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-3">
          {!state.cart.length ? (
            <div className="text-center py-10 text-gray-400">
              <div className="text-4xl mb-3">🛒</div>
              <div className="font-bold">Your cart is empty</div>
              <div className="text-sm mt-1">Add products to get started</div>
            </div>
          ) : state.cart.map(c => {
            const p = PRODUCTS.find(x => x.id === c.id);
            return (
              <div key={c.id} className="flex gap-3 py-3 border-b">
                <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center text-2xl shrink-0">{p.emoji}</div>
                <div className="flex-1">
                  <div className="text-sm font-bold leading-snug">{p.name}</div>
                  <div className="text-xs text-gray-400 mb-1">${p.price.toFixed(2)} each</div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => dispatch({ type: "UPDATE_QTY", id: p.id, delta: -1 })} className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-sm hover:bg-gray-200">−</button>
                    <span className="text-sm font-semibold w-5 text-center">{c.qty}</span>
                    <button onClick={() => dispatch({ type: "UPDATE_QTY", id: p.id, delta: 1 })} className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center text-sm hover:bg-gray-200">+</button>
                    <button onClick={() => dispatch({ type: "REMOVE_FROM_CART", id: p.id })} className="text-xs text-red-400 hover:text-red-600 ml-1">✕ Remove</button>
                  </div>
                </div>
                <div className="text-sm font-bold">${(p.price * c.qty).toFixed(2)}</div>
              </div>
            );
          })}
        </div>
        {state.cart.length > 0 && (
          <div className="px-5 py-4 border-t">
            <div className="text-sm space-y-1 mb-3">
              <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${sub.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-500"><span>Shipping</span><span>{ship === 0 ? <span className="text-green-500">FREE</span> : `$${ship.toFixed(2)}`}</span></div>
              <div className="flex justify-between text-gray-500"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
              <div className="flex justify-between font-extrabold text-base pt-1 border-t"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            <button onClick={() => { onClose(); navigate("checkout"); }} className="w-full bg-[#F5A623] text-[#0F1923] font-bold py-3 rounded-lg hover:bg-[#e8951a] transition">
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}