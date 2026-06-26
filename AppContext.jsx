import { createContext, useContext, useReducer, useEffect } from "react";

const AppContext = createContext();

const initialState = {
  cart: JSON.parse(localStorage.getItem("sw_cart") || "[]"),
  user: JSON.parse(localStorage.getItem("sw_user") || "null"),
  toasts: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find(c => c.id === action.id);
      const cart = existing
        ? state.cart.map(c => c.id === action.id ? { ...c, qty: action.qty ?? c.qty + 1 } : c)
        : [...state.cart, { id: action.id, qty: action.qty ?? 1 }];
      return { ...state, cart };
    }
    case "REMOVE_FROM_CART":
      return { ...state, cart: state.cart.filter(c => c.id !== action.id) };
    case "UPDATE_QTY":
      return { ...state, cart: state.cart.map(c => c.id === action.id ? { ...c, qty: Math.max(1, c.qty + action.delta) } : c) };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "SET_USER":
      return { ...state, user: action.user };
    case "LOGOUT":
      return { ...state, user: null };
    case "ADD_TOAST":
      return { ...state, toasts: [...state.toasts, action.toast] };
    case "REMOVE_TOAST":
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.id) };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => { localStorage.setItem("sw_cart", JSON.stringify(state.cart)); }, [state.cart]);
  useEffect(() => { localStorage.setItem("sw_user", JSON.stringify(state.user)); }, [state.user]);

  function toast(msg, type = "success") {
    const id = Date.now();
    dispatch({ type: "ADD_TOAST", toast: { id, msg, type } });
    setTimeout(() => dispatch({ type: "REMOVE_TOAST", id }), 2800);
  }

  return (
    <AppContext.Provider value={{ state, dispatch, toast }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);