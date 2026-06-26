import { useApp } from "../context/AppContext";

export default function Toast() {
  const { state } = useApp();
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999] flex flex-col gap-2 pointer-events-none">
      {state.toasts.map(t => (
        <div key={t.id} className={`px-5 py-2.5 rounded-xl text-sm font-medium text-white flex items-center gap-2 min-w-[220px] justify-center animate-bounce-in ${
          t.type === "success" ? "bg-green-800" : t.type === "error" ? "bg-red-800" : "bg-[#0F1923]"
        }`}>
          {t.type === "success" ? "✓" : t.type === "error" ? "✕" : "ℹ"} {t.msg}
        </div>
      ))}
    </div>
  );
}