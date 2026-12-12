// =====================================================================
// StudyDetails.js  —  ONE study  (URL: "/studies/:id")  — DYNAMIC PAGE
// ---------------------------------------------------------------------
// useParams() reads the ":id" part of the URL.
//   /studies/3  ->  id = "3"   (always a STRING, so we use Number(id))
// Then we find that study in our data. If it doesn't exist we show a
// friendly "not found" message instead of crashing.
// =====================================================================

import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ForumIcon from "@mui/icons-material/Forum";
import { DataContext } from "../context/DataContext";
import { AuthContext } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import StudyCard from "../components/StudyCard";
import { formatDate } from "../utils/storage";
import "../styles/Studies.css";

const StudyDetails = () => {
  const { id } = useParams();
  const { studies } = useContext(DataContext);
  const { users } = useContext(AuthContext);

  const study = studies.find((s) => s.id === Number(id));

  if (!study) {
    return (
      <div className="container section empty">
        <h2>Study not found</h2>
        <p className="muted">It may have been removed, or the link is wrong.</p>
        <Link to="/studies" className="btn btn-primary">Back to studies</Link>
      </div>
    );
  }

  const doctor = users.find((u) => u.id === study.doctorId);

  // Other studies in the same category (max 3), without this one
  const related = studies
    .filter((s) => s.category === study.category && s.id !== study.id)
    .slice(0, 3);

  return (
    <div className="container section">
      <Link to="/studies" className="backLink">
        <ArrowBackIcon fontSize="small" /> All studies
      </Link>

      <div className="detailsLayout">
        <article className="card article">
          <div className="cardTop">
            <span className={`tag tag-${study.category}`}>{study.category}</span>
            <span className="muted small">
              <AccessTimeIcon style={{ fontSize: 15 }} /> {study.readTime} min read
            </span>
          </div>

          <h1>{study.title}</h1>
          <p className="lead">{study.summary}</p>

          <div className="articleMeta">
            <span>
              Disease: <strong>{study.disease}</strong>
            </span>
            <span>Published {formatDate(study.date)}</span>
          </div>

          {/* each paragraph of the content array becomes a <p> */}
          {study.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <div className="note">
            This summary is general information. Always ask your own doctor before
            changing any treatment.
          </div>
        </article>

        <aside className="sidebar">
          {doctor && (
            <div className="card authorBox">
              <Avatar name={doctor.name} role="doctor" size="large" />
              <h3>Dr. {doctor.name}</h3>
              <span className={`tag tag-${doctor.specialty}`}>{doctor.specialty}</span>
              {doctor.bio && <p className="muted small">{doctor.bio}</p>}
            </div>
          )}

          <div className="card askBox">
            <ForumIcon />
            <h3>Have a question about {study.disease}?</h3>
            <p className="muted small">Ask our doctors and community in the forum.</p>
            <Link to="/forum" className="btn btn-primary btn-small">Go to forum</Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section">
          <h2 className="sectionTitle">More in {study.category}</h2>
          <div className="grid">
            {related.map((s) => (
              <StudyCard key={s.id} study={s} doctor={users.find((u) => u.id === s.doctorId)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default StudyDetails;
