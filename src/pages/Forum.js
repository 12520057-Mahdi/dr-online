// =====================================================================
// Forum.js  —  Discussion topics  (URL: "/forum")
// ---------------------------------------------------------------------
// - Everyone can read, search and filter topics
// - Logged-in users (doctors AND patients) can start a new topic
// - Visitors see a "Login to post" message instead of the form
// =====================================================================

import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import AddCommentIcon from "@mui/icons-material/AddComment";
import { DataContext } from "../context/DataContext";
import { AuthContext } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";
import TopicCard from "../components/TopicCard";
import specialties from "../data/specialties";
import "../styles/Forum.css";

const emptyForm = { title: "", category: "", body: "" };

const Forum = () => {
  const { topics, addTopic } = useContext(DataContext);
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showMine, setShowMine] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState([]);

  const text = search.toLowerCase();
  const visibleTopics = topics
    .filter(
      (t) => t.title.toLowerCase().includes(text) || t.body.toLowerCase().includes(text)
    )
    .filter((t) => category === "All" || t.category === category)
    .filter((t) => !showMine || (currentUser && t.authorName === currentUser.name))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = [];
    if (form.title.trim().length < 5) newErrors.push("Title must be at least 5 characters.");
    if (!form.category) newErrors.push("Please choose a category.");
    if (form.body.trim().length < 15) newErrors.push("Please describe your topic (at least 15 characters).");

    setErrors(newErrors);
    if (newErrors.length > 0) return;

    const newId = addTopic(form, currentUser);
    setForm(emptyForm);
    setShowForm(false);
    navigate(`/forum/${newId}`);
  };

  return (
    <div>
      <PageHeader
        title="Discussion forum"
        subtitle="Ask questions, share experiences, and learn together."
      >
        {currentUser ? (
          <button className="btn btn-light" onClick={() => setShowForm(!showForm)}>
            <AddCommentIcon fontSize="small" />
            {showForm ? "Close form" : "Start a topic"}
          </button>
        ) : (
          <Link to="/login" state={{ from: "/forum" }} className="btn btn-light">
            Login to post a topic
          </Link>
        )}
      </PageHeader>

      <section className="container section">
        {currentUser && showForm && (
          <form className="card formCard" onSubmit={handleSubmit}>
            <h2>Start a new topic</h2>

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
                  placeholder="What do you want to talk about?" />
              </label>
              <label>
                Category
                <select name="category" value={form.category} onChange={handleChange}>
                  <option value="">Choose a category...</option>
                  {specialties.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              Details
              <textarea name="body" rows="5" value={form.body} onChange={handleChange}
                placeholder="Give some details so doctors and others can help you." />
            </label>

            <p className="muted small">
              Please don't share private information like your full name, phone
              number or address.
            </p>

            <button type="submit" className="btn btn-primary">Post topic</button>
          </form>
        )}

        <div className="toolbar">
          <div className="searchBox">
            <SearchIcon />
            <input
              placeholder="Search discussions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {currentUser && (
            <label className="toggle">
              <input type="checkbox" checked={showMine}
                onChange={(e) => setShowMine(e.target.checked)} />
              My topics only
            </label>
          )}
        </div>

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
          {visibleTopics.length} {visibleTopics.length === 1 ? "topic" : "topics"}
        </p>

        {visibleTopics.length === 0 ? (
          <div className="empty">
            <h3>No discussions found</h3>
            <p className="muted">Be the first to start one!</p>
          </div>
        ) : (
          <div className="list">
            {visibleTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Forum;
