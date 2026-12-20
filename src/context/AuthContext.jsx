
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("taskflow_session")) || null;
  });

  // Signup
  const signup = (name, email, password) => {
    const users = JSON.parse(
      localStorage.getItem("taskflow_users") || "[]"
    );

    const existingUser = users.find(
      (u) => u.email === email.toLowerCase()
    );

    if (existingUser) {
      return { success: false, message: "Email already registered." };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name,
      email: email.toLowerCase(),
      password
    };

    localStorage.setItem(
      "taskflow_users",
      JSON.stringify([...users, newUser])
    );

    return { success: true };
  };

  // Login
  const login = (email, password) => {
    const users = JSON.parse(
      localStorage.getItem("taskflow_users") || "[]"
    );

    const foundUser = users.find(
      (u) =>
        u.email === email.toLowerCase() &&
        u.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid email or password."
      };
    }

    const session = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email
    };

    localStorage.setItem(
      "taskflow_session",
      JSON.stringify(session)
    );

    setUser(session);

    return { success: true };
  };

  // Update Profile
  const updateProfile = (name, email) => {
    if (!user) {
      return { success: false, message: "Please login first." };
    }

    const users = JSON.parse(
      localStorage.getItem("taskflow_users") || "[]"
    );

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (u) =>
        u.email === normalizedEmail &&
        u.id !== user.id
    );

    if (existingUser) {
      return {
        success: false,
        message: "This email is already registered."
      };
    }

    const updatedUsers = users.map((u) =>
      u.id === user.id
        ? {
            ...u,
            name: name.trim(),
            email: normalizedEmail
          }
        : u
    );

    const updatedSession = {
      ...user,
      name: name.trim(),
      email: normalizedEmail
    };

    localStorage.setItem(
      "taskflow_users",
      JSON.stringify(updatedUsers)
    );

    localStorage.setItem(
      "taskflow_session",
      JSON.stringify(updatedSession)
    );

    setUser(updatedSession);

    return { success: true, message: "Profile updated successfully!" };
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("taskflow_session");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signup,
        login,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
