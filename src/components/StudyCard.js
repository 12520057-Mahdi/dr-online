// =====================================================================
// StudyCard.js  —  A REUSABLE card that shows ONE study
// ---------------------------------------------------------------------
// Props: study (object) and doctor (object, the author)
// Used in Home.js, Studies.js and StudyDetails.js (related studies):
//   <StudyCard study={s} doctor={d} />
// The whole card is a Link to the dynamic page /studies/:id
// =====================================================================

import { Link } from "react-router-dom";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Avatar from "./Avatar";
import { formatDate } from "../utils/storage";

const StudyCard = ({ study, doctor }) => {
  return (
    <Link to={`/studies/${study.id}`} className="card studyCard">
      <div className="cardTop">
        <span className={`tag tag-${study.category}`}>{study.category}</span>
        <span className="muted small">
          <AccessTimeIcon style={{ fontSize: 15 }} /> {study.readTime} min read
        </span>
      </div>

      <h3>{study.title}</h3>
      <p className="muted">{study.summary}</p>

      <div className="cardBottom">
        {doctor && (
          <span className="author">
            <Avatar name={doctor.name} role="doctor" size="small" />
            Dr. {doctor.name}
          </span>
        )}
        <span className="muted small">{formatDate(study.date)}</span>
      </div>
    </Link>
  );
};

export default StudyCard;
