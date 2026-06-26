import { useState } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS, PROMOS } from "../data/products";

const PAYMENT_METHODS = [
  { id: "card", label: "Credit Card", icon: "💳" },
  { id: "paypal", label: "PayPal", icon: "🅿" },
  { id: "apple", label: "Apple Pay", icon: "🍎" },
  { id: "google", label: "Google Pay", icon: "G" },
];

export default function Checkout({ navigate }) {
  const { state, dispatch, toast } = useApp();
  const [pm, setPm] = useState("card");
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(null);
  const [promoMsg, setPromoMsg] = useState(null);
  const [form, setForm] = useState({ fname: "", lname: "", email: state.user?.email || "", addr: "", city: "", zip: "", card: "", exp: "", cvv: "", cname: "" });

  const sub = state.cart.reduce((a, c) => { const p = PRODUCTS.find(x => x.id === c.id); return a + p.price * c.qty; }, 0);
  const disc = promoApplied ? (promoApplied.pct ? sub * (promoApplied.pct / 100) : promoApplied.flat || 0) : 0;
  const ship = sub > 75 ? 0 : 5.99;
  const tax = (sub - disc) * 0.08;
  const total = sub - disc + ship + tax;

  function applyPromo() {
    const code = promo.trim().toUpperCase();
    if (PROMOS[code]) { setPromoApplied(PROMOS[code]); setPromoMsg({ ok: true, text: `✓ Applied: ${PROMOS[code].label}` }); }
    else { setPromoApplied(null); setPromoMsg({ ok: false, text: "Invalid promo code" }); }
  }

  function formatCard(v) { return v.replace(/\D/g, "").substring(0, 16).replace(/(.{4})/g, "$1 ").trim(); }
  function formatExp(v) { const d = v.replace(/\D/g, "").substring(0, 4); return d.length >= 2 ? d.substring(0, 2) + " / " + d.substring(2) : d; }

  function placeOrder() {
    if (!form.fname || !form.lname || !form.email || !form.addr) { toast("Please fill in all shipping details", "error"); return; }
    if (pm === "card" && (form.card.replace(/\s/g, "").length < 16 || !form.exp || form.cvv.length < 3)) { toast("Please complete payment details", "error"); return; }
    navigate("processing-fake");
    setTimeout(() => {
      dispatch({ type: "CLEAR_CART" });
      navigate("success");
      toast("Payment successful! 🎉");
    }, 2200);
  }

  if (!state.cart.length) return (
    <div className="text-center py-16">
      <div className="text-4xl mb-3">🛒</div>
      <div className="font-bold text-xl mb-2">Your cart is empty</div>
      <button onClick={() => navigate("shop")} className="bg-[#F5A623] text-[#0F1923] font-bold px-6 py-2.5 rounded-lg mt-2">Browse Products</button>
    </div>
  );

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <button onClick={() => navigate("shop")} className="text-xl hover:opacity-70">←</button>
        <h1 className="text-2xl font-extrabold">Checkout</h1>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5 items-start">
        <div className="space-y-4">
          {/* Shipping */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-bold text-base mb-4 pb-3 border-b">📦 Shipping Information</h2>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">First Name</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="Alex" value={form.fname} onChange={e => setForm(f => ({...f, fname: e.target.value}))} /></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">Last Name</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="Smith" value={form.lname} onChange={e => setForm(f => ({...f, lname: e.target.value}))} /></div>
            </div>
            <div className="mb-3"><label className="text-xs font-semibold text-gray-500 block mb-1">Email</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="alex@email.com" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} /></div>
            <div className="mb-3"><label className="text-xs font-semibold text-gray-500 block mb-1">Address</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="123 Main Street" value={form.addr} onChange={e => setForm(f => ({...f, addr: e.target.value}))} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">City</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="New York" value={form.city} onChange={e => setForm(f => ({...f, city: e.target.value}))} /></div>
              <div><label className="text-xs font-semibold text-gray-500 block mb-1">ZIP</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="10001" value={form.zip} onChange={e => setForm(f => ({...f, zip: e.target.value}))} /></div>
            </div>
          </div>
          {/* Payment */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="font-bold text-base mb-4 pb-3 border-b">💳 Payment</h2>
            <div className="flex gap-3 mb-4 flex-wrap">
              {PAYMENT_METHODS.map(m => (
                <div key={m.id} onClick={() => setPm(m.id)} className={`flex-1 min-w-[90px] border-2 rounded-lg p-2.5 text-center cursor-pointer transition text-sm font-semibold ${pm === m.id ? "border-[#F5A623] bg-amber-50" : "border-gray-200"}`}>
                  <div className="text-xl mb-1">{m.icon}</div>{m.label}
                </div>
              ))}
            </div>
            {pm === "card" ? (
              <div className="space-y-3">
                <div><label className="text-xs font-semibold text-gray-500 block mb-1">Card Number</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="4242 4242 4242 4242" value={form.card} onChange={e => setForm(f => ({...f, card: formatCard(e.target.value)}))} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="text-xs font-semibold text-gray-500 block mb-1">Expiry</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="MM / YY" value={form.exp} onChange={e => setForm(f => ({...f, exp: formatExp(e.target.value)}))} /></div>
                  <div><label className="text-xs font-semibold text-gray-500 block mb-1">CVV</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="123" maxLength={3} value={form.cvv} onChange={e => setForm(f => ({...f, cvv: e.target.value.replace(/\D/g,"")}))} /></div>
                </div>
                <div><label className="text-xs font-semibold text-gray-500 block mb-1">Cardholder Name</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="Alex Smith" value={form.cname} onChange={e => setForm(f => ({...f, cname: e.target.value}))} /></div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-500 text-center">
                <div className="text-2xl mb-2">{PAYMENT_METHODS.find(m => m.id === pm).icon}</div>
                {{ paypal: "You'll be redirected to PayPal to complete your payment.", apple: "Authenticate with Face ID or Touch ID.", google: "Google Pay will prompt you to confirm." }[pm]}
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 lg:sticky lg:top-20">
          <h2 className="font-bold text-base mb-4 pb-3 border-b">🛍 Order Summary</h2>
          {state.cart.map(c => { const p = PRODUCTS.find(x => x.id === c.id); return (
            <div key={c.id} className="flex items-center gap-3 py-2.5 border-b">
              <div className="w-11 h-11 rounded-lg bg-gray-100 flex items-center justify-center text-xl shrink-0">{p.emoji}</div>
              <div className="flex-1 text-sm"><div className="font-semibold">{p.name}</div><div className="text-gray-400 text-xs">Qty: {c.qty}</div></div>
              <div className="text-sm font-bold">${(p.price * c.qty).toFixed(2)}</div>
            </div>
          );})}
          <div className="mt-3 space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>${sub.toFixed(2)}</span></div>
            {disc > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>−${disc.toFixed(2)}</span></div>}
            <div className="flex justify-between text-gray-500"><span>Shipping</span><span>{ship === 0 ? <span className="text-green-500">FREE</span> : `$${ship.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-gray-500"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between font-extrabold text-base pt-2 border-t"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
          <div className="flex gap-2 mt-3">
            <input className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="Promo code" value={promo} onChange={e => setPromo(e.target.value)} />
            <button onClick={applyPromo} className="bg-[#0F1923] text-white text-sm font-semibold px-3 py-2 rounded-lg hover:opacity-80">Apply</button>
          </div>
          {promoMsg && <div className={`text-xs mt-1 ${promoMsg.ok ? "text-green-600" : "text-red-500"}`}>{promoMsg.text}</div>}
          <div className="text-xs text-gray-400 mt-2">Try: <strong>SAVE10</strong>, <strong>WAVE20</strong>, <strong>FIRST5</strong></div>
          <button onClick={placeOrder} className="w-full bg-[#F5A623] text-[#0F1923] font-extrabold py-3 rounded-lg mt-4 hover:bg-[#e8951a] transition text-base">
            Place Order →
          </button>
        </div>
      </div>
    </div>
  );
}