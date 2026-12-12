// =====================================================================
// Home.js  —  Landing page  (URL: "/")
// ---------------------------------------------------------------------
// Sections:
//   1) Hero: big green panel, "live" badge, headline, buttons,
//      floating cards and an animated heartbeat line
//   2) Ticker: the diseases from our studies scroll sideways forever
//   3) Numbers in colorful tiles (calculated from the data)
//   4) "How it works" in 3 colored steps
//   5) Latest 3 studies    -> sort by date, then slice(0, 3)
//   6) Trending 3 topics   -> sort by number of replies
//   7) Call to action for doctors (only when logged out)
// =====================================================================

import { useContext } from "react";
import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import VerifiedIcon from "@mui/icons-material/Verified";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import { DataContext } from "../context/DataContext";
import { AuthContext } from "../context/AuthContext";
import StudyCard from "../components/StudyCard";
import TopicCard from "../components/TopicCard";
import Avatar from "../components/Avatar";
import "../styles/Home.css";

const steps = [
  {
    title: "Create your account",
    text: "Join as a patient, or as a doctor with your specialty.",
  },
  {
    title: "Read recent studies",
    text: "Doctors explain new research about diseases in simple words.",
  },
  {
    title: "Ask and discuss",
    text: "Post a topic and get answers from doctors and other patients.",
  },
];

const Home = () => {
  const { studies, topics } = useContext(DataContext);
  const { users, currentUser } = useContext(AuthContext);

  // [...array] makes a copy, so sort() doesn't change the original state
  const latestStudies = [...studies]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const trendingTopics = [...topics]
    .sort((a, b) => b.replies.length - a.replies.length)
    .slice(0, 3);

  const doctors = users.filter((u) => u.role === "doctor");
  const replyCount = topics.reduce((sum, t) => sum + t.replies.length, 0);

  const findDoctor = (id) => users.find((u) => u.id === id);

  // The newest study is shown on a floating card in the hero
  const featured = latestStudies[0];

  // Words for the ticker: every disease + specialty, without duplicates.
  // new Set() removes repeated words, [...] turns it back into an array.
  const tickerWords = [
    ...new Set([...studies.map((s) => s.disease), ...studies.map((s) => s.category)]),
  ];

  return (
    <div className="home">
      {/* ---------- 1) HERO ---------- */}
      <section className="container">
        <div className="hero">
          <div className="heroText">
            <span className="liveBadge">
              <span className="liveDot" /> {doctors.length} doctors answering questions
            </span>
            <h1>
              Health questions? Get answers from <mark>real doctors.</mark>
            </h1>
            <p>
              Doctors share the latest studies on diseases in plain words, and
              patients ask, discuss and learn together in one friendly forum.
            </p>
            <div className="heroButtons">
              <Link to="/studies" className="btn btn-primary">
                Browse studies <ArrowForwardIcon fontSize="small" />
              </Link>
              <Link to={currentUser ? "/forum" : "/login"} className="btn btn-outline">
                {currentUser ? "Join a discussion" : "Create free account"}
              </Link>
            </div>

            {/* small row of doctor avatars = social proof */}
            <div className="avatarRow">
              {doctors.slice(0, 4).map((d) => (
                <Avatar key={d.id} name={d.name} role="doctor" size="medium" />
              ))}
              <span className="avatarText">
                <strong>{doctors.length} verified doctors</strong> already on board
              </span>
            </div>
          </div>

          {/* Floating cards (decoration + the newest study) */}
          <div className="heroVisual">
            {featured && (
              <Link to={`/studies/${featured.id}`} className="sticker stickerStudy">
                <span className="stickerLabel">New study</span>
                <span className={`tag tag-${featured.category}`}>{featured.category}</span>
                <h3>{featured.title}</h3>
                <span className="readLink">
                  Read it <ArrowForwardIcon fontSize="small" />
                </span>
              </Link>
            )}

            <div className="sticker stickerVerified" aria-hidden="true">
              <VerifiedIcon /> Verified doctors only
            </div>

            <div className="sticker stickerReplies" aria-hidden="true">
              <ChatBubbleIcon />
              <div>
                <strong>{replyCount}</strong>
                <span>replies so far</span>
              </div>
            </div>
          </div>

          {/* Heartbeat line that draws itself again and again */}
          <svg className="heartbeat" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70 H380 L410 70 L430 20 L460 110 L490 40 L510 70 H700 L720 70 L735 45 L755 95 L770 70 H1200" />
          </svg>
        </div>
      </section>

      {/* ---------- 2) TICKER ---------- */}
      {/* The list is repeated twice so the loop has no gap */}
      <div className="ticker" aria-hidden="true">
        <div className="tickerTrack">
          {[...tickerWords, ...tickerWords].map((word, index) => (
            <span key={index}>{word} &middot;</span>
          ))}
        </div>
      </div>

      {/* ---------- 3) NUMBERS ---------- */}
      <section className="container stats">
        <div className="statTile">
          <strong>{doctors.length}</strong>
          <span>Verified doctors</span>
        </div>
        <div className="statTile">
          <strong>{studies.length}</strong>
          <span>Studies shared</span>
        </div>
        <div className="statTile">
          <strong>{topics.length}</strong>
          <span>Discussions</span>
        </div>
        <div className="statTile">
          <strong>{replyCount}</strong>
          <span>Replies</span>
        </div>
      </section>

      {/* ---------- 4) HOW IT WORKS ---------- */}
      <section className="container section">
        <h2 className="sectionTitle">How it works</h2>
        <div className="steps">
          {steps.map((step, index) => (
            <div className="card step" key={step.title}>
              <span className="stepNumber">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- 5) LATEST STUDIES ---------- */}
      <section className="container section">
        <div className="sectionHead">
          <h2 className="sectionTitle">Latest studies</h2>
          <Link to="/studies" className="seeAll">
            See all <ArrowForwardIcon fontSize="small" />
          </Link>
        </div>
        <div className="grid gridFit">
          {latestStudies.map((study) => (
            <StudyCard key={study.id} study={study} doctor={findDoctor(study.doctorId)} />
          ))}
        </div>
      </section>

      {/* ---------- 6) TRENDING TOPICS ---------- */}
      <section className="container section">
        <div className="sectionHead">
          <h2 className="sectionTitle">Trending discussions</h2>
          <Link to="/forum" className="seeAll">
            Open forum <ArrowForwardIcon fontSize="small" />
          </Link>
        </div>
        <div className="list">
          {trendingTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </div>
      </section>

      {/* ---------- 7) CALL TO ACTION ---------- */}
      {!currentUser && (
        <section className="container section">
          <div className="ctaBox">
            <div>
              <h2>Are you a doctor?</h2>
              <p>Share recent studies with patients and answer their questions.</p>
            </div>
            <Link to="/login" className="btn btn-primary">
              Join as a doctor <ArrowForwardIcon fontSize="small" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
