import { createContext, useContext, useReducer, useEffect } from "react";
import { authAPI, tokenManager } from "../services/api.js";

// ─── State ────────────────────────────────────────────────────────────────────
const initialState = {
  user:        null,
  token:       tokenManager.get(),
  isLoggedIn:  false,
  loading:     false,
  error:       null,
};

function authReducer(state, action) {
  switch (action.type) {
    case "SET_LOADING": return { ...state, loading: action.loading, error: null };
    case "SET_ERROR":   return { ...state, error: action.error, loading: false };
    case "LOGIN_SUCCESS":
      tokenManager.set(action.token);
      return { ...state, user: action.user, token: action.token, isLoggedIn: true, loading: false, error: null };
    case "LOGOUT":
      tokenManager.remove();
      return { ...initialState, token: null };
    case "SET_USER":
      return { ...state, user: action.user, isLoggedIn: true, loading: false };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore session on mount
  useEffect(() => {
    const token = tokenManager.get();
    if (!token) return;

    dispatch({ type: "SET_LOADING", loading: true });
    authAPI.me()
      .then(res => dispatch({ type: "SET_USER", user: res.data }))
      .catch(() => dispatch({ type: "LOGOUT" })); // invalid token → clear
  }, []);

  // ─── Actions ──────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    dispatch({ type: "SET_LOADING", loading: true });
    try {
      const res = await authAPI.login({ email, password });
      dispatch({ type: "LOGIN_SUCCESS", user: res.data.user, token: res.data.token });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", error: err.message });
      return { success: false, error: err.message };
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: "SET_LOADING", loading: true });
    try {
      const res = await authAPI.register({ name, email, password });
      dispatch({ type: "LOGIN_SUCCESS", user: res.data.user, token: res.data.token });
      return { success: true };
    } catch (err) {
      dispatch({ type: "SET_ERROR", error: err.message });
      return { success: false, error: err.message };
    }
  };

  const logout = () => dispatch({ type: "LOGOUT" });

  const updateProfile = async (data) => {
    try {
      const res = await authAPI.updateMe(data);
      dispatch({ type: "SET_USER", user: res.data });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  return (
    <AuthContext.Provider value={{ state, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};
