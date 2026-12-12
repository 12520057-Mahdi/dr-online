// =====================================================================
// Studies.js  —  List of recent studies  (URL: "/studies")
// ---------------------------------------------------------------------
// Everyone can:   search, filter by category, sort by date
// Doctors can:    open the "Publish a study" form
// Key ideas: controlled inputs, .filter(), .sort(), conditional rendering
// =====================================================================

import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import PostAddIcon from "@mui/icons-material/PostAdd";
import { DataContext } from "../context/DataContext";
import { AuthContext } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";
import StudyCard from "../components/StudyCard";
import specialties from "../data/specialties";
import "../styles/Studies.css";

const emptyForm = { title: "", disease: "", category: "", summary: "", content: "" };

const Studies = () => {
  const { studies, addStudy } = useContext(DataContext);
  const { users, currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  // ---- Search / filter / sort state ----
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  // ---- "Publish a study" form state (doctors only) ----
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState([]);

  const isDoctor = currentUser && currentUser.role === "doctor";
  const findDoctor = (id) => users.find((u) => u.id === id);

  // 1) keep studies that match the search text AND the category
  // 2) sort them by date
  const text = search.toLowerCase();
  const visibleStudies = studies
    .filter(
      (s) =>
        s.title.toLowerCase().includes(text) ||
        s.disease.toLowerCase().includes(text) ||
        s.summary.toLowerCase().includes(text)
    )
    .filter((s) => category === "All" || s.category === category)
    .sort((a, b) =>
      sortOrder === "newest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

  // One function for ALL inputs: [e.target.name] picks the right field
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = [];
    if (form.title.trim().length < 5) newErrors.push("Title must be at least 5 characters.");
    if (!form.disease.trim()) newErrors.push("Disease is required.");
    if (!form.category) newErrors.push("Please choose a category.");
    if (form.summary.trim().length < 20) newErrors.push("Summary must be at least 20 characters.");
    if (form.content.trim().length < 50) newErrors.push("Full text must be at least 50 characters.");

    setErrors(newErrors);
    if (newErrors.length > 0) return;

    const newId = addStudy(form, currentUser);
    setForm(emptyForm);
    setShowForm(false);
    navigate(`/studies/${newId}`); // open the new study's page
  };

  return (
    <div>
      <PageHeader
        title="Recent studies"
        subtitle="New research about diseases, explained by our doctors."
      >
        {isDoctor && (
          <button className="btn btn-light" onClick={() => setShowForm(!showForm)}>
            <PostAddIcon fontSize="small" />
            {showForm ? "Close form" : "Publish a study"}
          </button>
        )}
      </PageHeader>

      <section className="container section">
        {/* ---------- Publish form (doctors only) ---------- */}
        {isDoctor && showForm && (
          <form className="card formCard" onSubmit={handleSubmit}>
            <h2>Publish a new study</h2>

            {errors.length > 0 && (
              <ul className="errorBox">
                {errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            )}

            <div className="formRow">
              <label>
                Title
                <input name="title" value={form.title} onChange={handleChange}
                  placeholder="e.g. New treatment options for migraine" />
              </label>
              <label>
                Disease
                <input name="disease" value={form.disease} onChange={handleChange}
                  placeholder="e.g. Migraine" />
              </label>
            </div>

            <label>
              Category
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="">Choose a category...</option>
                {specialties.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>

            <label>
              Short summary
              <textarea name="summary" rows="2" value={form.summary} onChange={handleChange}
                placeholder="One or two sentences that appear on the card" />
            </label>

            <label>
              Full text
              <textarea name="content" rows="7" value={form.content} onChange={handleChange}
                placeholder="Explain the study in simple words. Each new line becomes a paragraph." />
            </label>

            <button type="submit" className="btn btn-primary">Publish study</button>
          </form>
        )}

        {/* ---------- Toolbar: search + sort ---------- */}
        <div className="toolbar">
          <div className="searchBox">
            <SearchIcon />
            <input
              placeholder="Search by title or disease..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {/* ---------- Category filter buttons ---------- */}
        <div className="filters">
          {["All", ...specialties].map((c) => (
            <button
              key={c}
              className={category === c ? "chip active" : "chip"}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="muted small resultCount">
          Showing {visibleStudies.length} of {studies.length} studies
        </p>

        {/* ---------- Results ---------- */}
        {visibleStudies.length === 0 ? (
          <div className="empty">
            <h3>No studies found</h3>
            <p className="muted">Try another word or choose "All" categories.</p>
          </div>
        ) : (
          <div className="grid">
            {visibleStudies.map((study) => (
              <StudyCard key={study.id} study={study} doctor={findDoctor(study.doctorId)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Studies;
