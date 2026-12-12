// =====================================================================
// TopicCard.js  —  A REUSABLE row that shows ONE forum topic
// ---------------------------------------------------------------------
// Props: topic (object)
// Shows the author, the category, and how many replies it has.
// Also tells the user if a doctor has already answered.
// =====================================================================

import { Link } from "react-router-dom";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import Avatar from "./Avatar";
import RoleBadge from "./RoleBadge";
import { formatDate } from "../utils/storage";

const TopicCard = ({ topic }) => {
  // .some() returns true if at least ONE reply is from a doctor
  const doctorAnswered = topic.replies.some((r) => r.authorRole === "doctor");

  return (
    <Link to={`/forum/${topic.id}`} className="card topicCard">
      <Avatar name={topic.authorName} role={topic.authorRole} />

      <div className="topicInfo">
        <h3>{topic.title}</h3>
        <div className="topicMeta">
          <span>{topic.authorName}</span>
          <RoleBadge role={topic.authorRole} />
          <span className={`tag tag-${topic.category}`}>{topic.category}</span>
          <span className="muted small">{formatDate(topic.date)}</span>
        </div>
        {doctorAnswered && topic.authorRole === "patient" && (
          <span className="answered">✓ Answered by a doctor</span>
        )}
      </div>

      <div className="replyCount" title="Replies">
        <ChatBubbleOutlineIcon fontSize="small" />
        {topic.replies.length}
      </div>
    </Link>
  );
};

export default TopicCard;
