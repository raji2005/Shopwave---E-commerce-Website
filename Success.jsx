export default function Success({ navigate }) {
  const orderId = "SWV-" + Math.random().toString(36).substring(2, 8).toUpperCase();
  return (
    <div className="max-w-md mx-auto mt-16 bg-white rounded-xl border border-gray-200 p-10 text-center shadow-md">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">✅</div>
      <h1 className="text-2xl font-extrabold mb-2">Order Confirmed!</h1>
      <p className="text-gray-500 text-sm leading-relaxed mb-5">Your order has been placed successfully and will be shipped soon.</p>
      <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm font-bold text-[#0F1923] mb-6">Order ID: {orderId}</div>
      <button onClick={() => navigate("shop")} className="bg-[#F5A623] text-[#0F1923] font-bold px-8 py-2.5 rounded-lg hover:bg-[#e8951a] transition">
        Continue Shopping
      </button>
    </div>
  );
}