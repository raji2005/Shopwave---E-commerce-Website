import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function Auth({ mode, navigate }) {
  const { dispatch, toast } = useApp();
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [form, setForm] = useState({ fn: "", ln: "", email: "", pass: "" });
  const [error, setError] = useState("");

  function doLogin() {
    if (!form.email || !form.pass) { setError("Please fill in all fields"); return; }
    const users = JSON.parse(localStorage.getItem("sw_users") || "[]");
    const user = users.find(u => u.email === form.email && u.password === form.pass);
    if (!user) { setError("Invalid email or password"); return; }
    dispatch({ type: "SET_USER", user });
    toast(`Welcome back, ${user.name.split(" ")[0]}! 👋`);
    navigate("shop");
  }

  function doRegister() {
    if (!form.fn || !form.ln || !form.email || !form.pass) { setError("Please fill in all fields"); return; }
    if (form.pass.length < 6) { setError("Password must be at least 6 characters"); return; }
    const users = JSON.parse(localStorage.getItem("sw_users") || "[]");
    if (users.find(u => u.email === form.email)) { setError("An account with this email already exists"); return; }
    const user = { name: form.fn + " " + form.ln, email: form.email, password: form.pass };
    users.push(user);
    localStorage.setItem("sw_users", JSON.stringify(users));
    dispatch({ type: "SET_USER", user });
    toast(`Welcome to ShopWave, ${form.fn}! 🎉`);
    navigate("shop");
  }

  const f = (k, v) => setForm(p => ({ ...p, [k]: v }));

  return (
    <div className="max-w-md mx-auto mt-12 bg-white rounded-xl border border-gray-200 p-8 shadow-md">
      <h1 className="text-2xl font-extrabold mb-1">{isLogin ? "Welcome back" : "Create account"}</h1>
      <p className="text-gray-400 text-sm mb-6">{isLogin ? "Sign in to your ShopWave account" : "Join ShopWave and start shopping"}</p>
      {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2.5 rounded-lg mb-4">{error}</div>}
      {!isLogin && (
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div><label className="text-xs font-semibold text-gray-500 block mb-1">First Name</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="Alex" value={form.fn} onChange={e => f("fn", e.target.value)} /></div>
          <div><label className="text-xs font-semibold text-gray-500 block mb-1">Last Name</label><input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="Smith" value={form.ln} onChange={e => f("ln", e.target.value)} /></div>
        </div>
      )}
      <div className="mb-3"><label className="text-xs font-semibold text-gray-500 block mb-1">Email</label><input type="email" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder="you@email.com" value={form.email} onChange={e => f("email", e.target.value)} /></div>
      <div className="mb-5"><label className="text-xs font-semibold text-gray-500 block mb-1">Password</label><input type="password" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#F5A623]" placeholder={isLogin ? "••••••••" : "Min 6 characters"} value={form.pass} onChange={e => f("pass", e.target.value)} /></div>
      <button onClick={isLogin ? doLogin : doRegister} className="w-full bg-[#F5A623] text-[#0F1923] font-bold py-3 rounded-lg hover:bg-[#e8951a] transition">
        {isLogin ? "Sign In" : "Create Account"}
      </button>
      <p className="text-center text-sm text-gray-500 mt-4">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <span className="text-[#F5A623] font-semibold cursor-pointer" onClick={() => { setIsLogin(!isLogin); setError(""); }}>
          {isLogin ? "Create one" : "Sign in"}
        </span>
      </p>
    </div>
  );
}   