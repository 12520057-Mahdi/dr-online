// =====================================================================
// AuthContext.js  —  Who is logged in? (shared with the WHOLE app)
// ---------------------------------------------------------------------
// We use useContext so any page can know the current user without
// passing props through every component (same idea as MessageContext
// from the Week 4 lecture).
//
// Phase 1 has NO backend, so:
//   - the starting users come from doctors.json + one demo patient
//   - new users and the logged-in user are saved in localStorage
// In Phase 2 these functions can call a real API instead.
// =====================================================================

import { createContext, useState, useEffect } from "react";
import doctors from "../data/doctors.json";
import { loadData, saveData } from "../utils/storage";

export const AuthContext = createContext();

// Demo patient account so the teacher can test the patient view quickly
const demoPatient = {
  id: 100,
  name: "Demo Patient",
  role: "patient",
  email: "patient@dronline.com",
  password: "patient123",
};

export const AuthProvider = ({ children }) => {
  // All registered users (starts with the doctors + the demo patient)
  const [users, setUsers] = useState(() =>
    loadData("users", [...doctors, demoPatient])
  );

  // The user who is logged in right now (null = nobody)
  const [currentUser, setCurrentUser] = useState(() =>
    loadData("currentUser", null)
  );

  // Save every time the lists change
  useEffect(() => {
    saveData("users", users);
  }, [users]);

  useEffect(() => {
    saveData("currentUser", currentUser);
  }, [currentUser]);

  // Returns an error message, or "" if login worked
  const login = (email, password) => {
    const found = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );
    if (!found) return "Wrong email or password.";
    setCurrentUser(found);
    return "";
  };

  // Returns an error message, or "" if registration worked
  const register = (newUser) => {
    const exists = users.some(
      (u) => u.email.toLowerCase() === newUser.email.trim().toLowerCase()
    );
    if (exists) return "An account with this email already exists.";

    const user = { ...newUser, email: newUser.email.trim(), id: Date.now() };
    setUsers([...users, user]); // add the new user to the list
    setCurrentUser(user); // log them in directly
    return "";
  };

  const logout = () => setCurrentUser(null);

  // Everything inside "value" is available to useContext(AuthContext)
  return (
    <AuthContext.Provider value={{ currentUser, users, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
