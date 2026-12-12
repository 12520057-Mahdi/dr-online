// =====================================================================
// TopicDetails.js  —  ONE discussion  (URL: "/forum/:id")  — DYNAMIC
// ---------------------------------------------------------------------
// - Reads the topic id from the URL with useParams()
// - Shows the question and all replies (doctor replies are highlighted)
// - Logged-in users can add a reply (controlled textarea)
// =====================================================================

import { useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { DataContext } from "../context/DataContext";
import { AuthContext } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import RoleBadge from "../components/RoleBadge";
import { formatDate } from "../utils/storage";
import "../styles/Forum.css";

const TopicDetails = () => {
  const { id } = useParams();
  const { topics, addReply } = useContext(DataContext);
  const { currentUser } = useContext(AuthContext);

  const [reply, setReply] = useState("");
  const [error, setError] = useState("");

  const topic = topics.find((t) => t.id === Number(id));

  if (!topic) {
    return (
      <div className="container section empty">
        <h2>Discussion not found</h2>
        <p className="muted">The link may be wrong.</p>
        <Link to="/forum" className="btn btn-primary">Back to forum</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (reply.trim().length < 3) {
      setError("Your reply is too short.");
      return;
    }
    addReply(topic.id, reply.trim(), currentUser);
    setReply("");
    setError("");
  };

  return (
    <div className="container section narrow">
      <Link to="/forum" className="backLink">
        <ArrowBackIcon fontSize="small" /> All discussions
      </Link>

      {/* ---------- The question ---------- */}
      <article className="card question">
        <div className="postHead">
          <Avatar name={topic.authorName} role={topic.authorRole} />
          <div>
            <strong>{topic.authorName}</strong> <RoleBadge role={topic.authorRole} />
            <div className="muted small">{formatDate(topic.date)}</div>
          </div>
          <span className={`tag tag-${topic.category}`}>{topic.category}</span>
        </div>
        <h1>{topic.title}</h1>
        <p>{topic.body}</p>
      </article>

      {/* ---------- Replies ---------- */}
      <h2 className="repliesTitle">
        {topic.replies.length} {topic.replies.length === 1 ? "reply" : "replies"}
      </h2>

      <div className="replies">
        {topic.replies.length === 0 && (
          <p className="muted">No replies yet. Share your thoughts below.</p>
        )}

        {topic.replies.map((r) => (
          <div key={r.id} className={r.authorRole === "doctor" ? "reply doctorReply" : "reply"}>
            <Avatar name={r.authorName} role={r.authorRole} size="small" />
            <div className="replyBody">
              <div className="replyHead">
                <strong>
                  {r.authorRole === "doctor" ? "Dr. " : ""}
                  {r.authorName}
                </strong>
                <RoleBadge role={r.authorRole} />
                <span className="muted small">{formatDate(r.date)}</span>
              </div>
              <p>{r.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- Reply form ---------- */}
      {currentUser ? (
        <form className="card replyForm" onSubmit={handleSubmit}>
          <label htmlFor="reply">
            Reply as <strong>{currentUser.name}</strong>
          </label>
          <textarea
            id="reply"
            rows="4"
            placeholder="Write a helpful reply..."
            value={reply}
            onChange={(e) => setReply(e.target.value)}
          />
          {error && <p className="errorText">{error}</p>}
          <button type="submit" className="btn btn-primary">Post reply</button>
        </form>
      ) : (
        <div className="card loginPrompt">
          <p>Want to join the discussion?</p>
          <Link to="/login" state={{ from: `/forum/${topic.id}` }} className="btn btn-primary">
            Login to reply
          </Link>
        </div>
      )}
    </div>
  );
};

export default TopicDetails;
