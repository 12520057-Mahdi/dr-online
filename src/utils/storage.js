// =====================================================================
// storage.js  —  Small helpers for localStorage and dates
// ---------------------------------------------------------------------
// localStorage only stores TEXT, so we use:
//   JSON.stringify(value) -> before saving   (JS value -> JSON text)
//   JSON.parse(text)      -> after loading   (JSON text -> JS value)
// try/catch protects the app if the saved text is broken or
// localStorage is blocked by the browser.
// =====================================================================

// Load a value from localStorage, or return "fallback" if nothing is saved
export const loadData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
};

// Save any JS value (array, object, string...) to localStorage
export const saveData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log("Could not save to localStorage:", error);
  }
};

// Turn "2026-12-08" into "Dec 8, 2026"
export const formatDate = (dateText) =>
  new Date(dateText).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

// Today's date as "YYYY-MM-DD" (used when a user posts something new)
export const today = () => new Date().toISOString().slice(0, 10);

// First letters of a name, used for the round avatars: "Karim Haddad" -> "KH"
export const initials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
