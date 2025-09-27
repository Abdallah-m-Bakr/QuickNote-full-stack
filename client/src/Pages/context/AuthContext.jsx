import { createContext, useState, useEffect } from "react";
import Swal from "sweetalert2";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token") || null;
  });

  // sync user with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // sync token with localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);

  // ✅ Register function
  const register = async ({ name, email, password }) => {
    try {
      const res = await fetch("http://localhost:5000/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (data.success) {
        Swal.fire({
          icon: "success",
          title: "Account created!",
          text: "Please login to continue.",
          confirmButtonColor: "#ff6b00",
        });
        return true;
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: data.error,
          confirmButtonColor: "#ff6b00",
        });
        return false;
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: "Please try again later.",
        confirmButtonColor: "#ff6b00",
      });
      return false;
    }
  };

  // ✅ Login function
  const login = async ({ email, password }) => {
    try {
      const res = await fetch("http://localhost:5000/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.success) {
        setUser(data.data);
        setToken(data.token);
        Swal.fire({
          icon: "success",
          title: "Welcome back!",
          text: `Hello, ${data.data.name}`,
          confirmButtonColor: "#ff6b00",
        });
        return true;
      } else {
        Swal.fire({
          icon: "error",
          title: "Login failed",
          text: data.error,
          confirmButtonColor: "#ff6b00",
        });
        return false;
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: "Please try again later.",
        confirmButtonColor: "#ff6b00",
      });
      return false;
    }
  };

  // ✅ Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    Swal.fire({
      icon: "success",
      title: "Logged out",
      confirmButtonColor: "#ff6b00",
    });
  };

  return (
    <AuthContext.Provider
      value={{ user, token, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
