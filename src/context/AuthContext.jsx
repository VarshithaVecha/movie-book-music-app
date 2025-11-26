/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  function register({ name, email, password }) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find((u) => u.email === email);
    if (exists) throw new Error("User already exists");

    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    return true;
  }

  function login({ email, password }) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const match = users.find((u) => u.email === email && u.password === password);
    if (!match) throw new Error("Invalid credentials");

    const token = Math.random().toString(36).slice(2) + Date.now();
    localStorage.setItem("token", token);
    localStorage.setItem(
      "user",
      JSON.stringify({ id: match.id, name: match.name, email: match.email })
    );

    setUser({ id: match.id, name: match.name, email: match.email });
    return true;
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  }

  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>;
}
