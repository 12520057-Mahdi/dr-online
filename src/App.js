// =====================================================================
// App.js  —  The ROOT component of Dr. Online
// ---------------------------------------------------------------------
// 1) Wraps the app in our two Context Providers (user + data)
// 2) Sets up ROUTING: which page to show for which URL
//      /                -> Home
//      /about           -> About
//      /services        -> Services
//      /studies         -> Studies          (list + add form for doctors)
//      /studies/:id     -> StudyDetails     (DYNAMIC page)
//      /forum           -> Forum            (list + new topic form)
//      /forum/:id       -> TopicDetails     (DYNAMIC page)
//      /contact         -> Contact
//      /login           -> Login / Register
//      *                -> NotFound (any other URL)
// 3) Keeps the light / dark theme in state + localStorage
// =====================================================================

import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";
import { loadData, saveData } from "./utils/storage";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Studies from "./pages/Studies";
import StudyDetails from "./pages/StudyDetails";
import Forum from "./pages/Forum";
import TopicDetails from "./pages/TopicDetails";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

function App() {
  // "light" or "dark" — remembered between visits
  const [theme, setTheme] = useState(() => loadData("theme", "light"));

  useEffect(() => {
    saveData("theme", theme);
    document.body.className = theme; // index.css has colors for .light and .dark
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <ScrollToTop />
          <div className="App">
            {/* NavBar and Footer are OUTSIDE <Routes>, so they appear on every page */}
            <NavBar theme={theme} toggleTheme={toggleTheme} />

            <main className="main">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/studies" element={<Studies />} />
                <Route path="/studies/:id" element={<StudyDetails />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/forum/:id" element={<TopicDetails />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
