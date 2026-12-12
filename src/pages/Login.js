// =====================================================================
// Login.js  —  Login and Register  (URL: "/login")
// ---------------------------------------------------------------------
// - "mode" state switches between the Login and Register tabs
// - On Register the user picks a role: Patient or Doctor.
//   Doctors must also choose their specialty.
// - After success we go back to the page the user came from
//   (location.state.from) or to the Home page.
//
// NOTE: Phase 1 has no backend, so accounts are kept in localStorage.
// This is fine for a demo but NOT secure; Phase 2 will use a real API.
// =====================================================================

import { useState, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import { AuthContext } from "../context/AuthContext";
import specialties from "../data/specialties";
import "../styles/Login.css";

const emptyRegister = {
  name: "",
  email: "",
  password: "",
  confirm: "",
  role: "patient",
  specialty: "",
};

const Login = () => {
  const { login, register, currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const goBackTo = (location.state && location.state.from) || "/";

  const [mode, setMode] = useState("login"); // "login" or "register"
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [regForm, setRegForm] = useState(emptyRegister);
  const [errors, setErrors] = useState([]);

  const switchMode = (newMode) => {
    setMode(newMode);
    setErrors([]);
  };

  // ---------- LOGIN ----------
  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginForm.email || !loginForm.password) {
      setErrors(["Please enter your email and password."]);
      return;
    }
    const error = login(loginForm.email, loginForm.password);
    if (error) setErrors([error]);
    else navigate(goBackTo);
  };

  // Fill the form with a demo account (helps the teacher test quickly)
  const fillDemo = (email, password) => {
    setLoginForm({ email, password });
    setErrors([]);
  };

  // ---------- REGISTER ----------
  const handleRegChange = (e) =>
    setRegForm({ ...regForm, [e.target.name]: e.target.value });

  const handleRegister = (e) => {
    e.preventDefault();
    const newErrors = [];
    if (regForm.name.trim().length < 3) newErrors.push("Full name must be at least 3 characters.");
    if (!/^\S+@\S+\.\S+$/.test(regForm.email)) newErrors.push("Email is not valid.");
    if (regForm.password.length < 6) newErrors.push("Password must be at least 6 characters.");
    if (regForm.password !== regForm.confirm) newErrors.push("Passwords do not match.");
    if (regForm.role === "doctor" && !regForm.specialty) newErrors.push("Please choose your specialty.");

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    // "confirm" is only for checking — we don't store it
    const { confirm, ...user } = regForm;
    if (user.role === "patient") delete user.specialty;
    user.name = user.name.trim();

    const error = register(user);
    if (error) setErrors([error]);
    else navigate(goBackTo);
  };

  // Already logged in? Show a small card instead of the forms
  if (currentUser) {
    return (
      <div className="authPage">
        <div className="card authCard center">
          <h2>You are logged in</h2>
          <p className="muted">
            Signed in as <strong>{currentUser.name}</strong> ({currentUser.role}).
          </p>
          <div className="authButtons">
            <Link to="/forum" className="btn btn-primary">Go to forum</Link>
            <button className="btn btn-outline" onClick={logout}>Logout</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="authPage">
      <div className="card authCard">
        {/* ---------- Tabs ---------- */}
        <div className="tabs">
          <button className={mode === "login" ? "active" : ""} onClick={() => switchMode("login")}>
            Login
          </button>
          <button className={mode === "register" ? "active" : ""} onClick={() => switchMode("register")}>
            Register
          </button>
        </div>

        {errors.length > 0 && (
          <ul className="errorBox">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        )}

        {mode === "login" ? (
          /* ================= LOGIN FORM ================= */
          <form onSubmit={handleLogin} noValidate>
            <h2>Welcome back</h2>
            <label>
              Email
              <input type="email" value={loginForm.email} placeholder="you@example.com"
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
            </label>
            <label>
              Password
              <input type="password" value={loginForm.password} placeholder="Your password"
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
            </label>
            <button type="submit" className="btn btn-primary full">Login</button>

            <div className="demo">
              <p className="muted small">Demo accounts (click to fill):</p>
              <button type="button" className="chip"
                onClick={() => fillDemo("karim@dronline.com", "doctor123")}>
                <LocalHospitalIcon style={{ fontSize: 16 }} /> Doctor
              </button>
              <button type="button" className="chip"
                onClick={() => fillDemo("patient@dronline.com", "patient123")}>
                <PersonIcon style={{ fontSize: 16 }} /> Patient
              </button>
            </div>
          </form>
        ) : (
          /* ================= REGISTER FORM ================= */
          <form onSubmit={handleRegister} noValidate>
            <h2>Create your account</h2>

            <p className="label">I am a...</p>
            <div className="roleChoice">
              <button type="button"
                className={regForm.role === "patient" ? "role active" : "role"}
                onClick={() => setRegForm({ ...regForm, role: "patient" })}>
                <PersonIcon />
                <strong>Patient</strong>
                <span>Read and ask questions</span>
              </button>
              <button type="button"
                className={regForm.role === "doctor" ? "role active" : "role"}
                onClick={() => setRegForm({ ...regForm, role: "doctor" })}>
                <LocalHospitalIcon />
                <strong>Doctor</strong>
                <span>Share studies and answer</span>
              </button>
            </div>

            <label>
              Full name
              <input name="name" value={regForm.name} onChange={handleRegChange}
                placeholder="e.g. Sara Khoury" />
            </label>

            {/* Only doctors need a specialty */}
            {regForm.role === "doctor" && (
              <label>
                Specialty
                <select name="specialty" value={regForm.specialty} onChange={handleRegChange}>
                  <option value="">Choose your specialty...</option>
                  {specialties.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}

            <label>
              Email
              <input name="email" type="email" value={regForm.email} onChange={handleRegChange}
                placeholder="you@example.com" />
            </label>

            <div className="formRow">
              <label>
                Password
                <input name="password" type="password" value={regForm.password}
                  onChange={handleRegChange} placeholder="At least 6 characters" />
              </label>
              <label>
                Confirm
                <input name="confirm" type="password" value={regForm.confirm}
                  onChange={handleRegChange} placeholder="Repeat password" />
              </label>
            </div>

            <button type="submit" className="btn btn-primary full">
              Register as {regForm.role}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
