// =====================================================================
// Services.js  —  What the platform offers  (URL: "/services")
// ---------------------------------------------------------------------
// The services are stored in an ARRAY OF OBJECTS and rendered with
// .map(). The "who" field shows which users can use each feature.
// =====================================================================

import { Link } from "react-router-dom";
import ArticleIcon from "@mui/icons-material/Article";
import ForumIcon from "@mui/icons-material/Forum";
import VerifiedIcon from "@mui/icons-material/Verified";
import SearchIcon from "@mui/icons-material/Search";
import PostAddIcon from "@mui/icons-material/PostAdd";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import PageHeader from "../components/PageHeader";
import "../styles/Services.css";

const services = [
  {
    icon: <ArticleIcon />,
    title: "Recent studies",
    text: "Read summaries of recent research about a disease, written by doctors in simple words.",
    who: "Everyone",
    link: "/studies",
  },
  {
    icon: <PostAddIcon />,
    title: "Publish a study",
    text: "Doctors can publish new studies for their patients directly from the Studies page.",
    who: "Doctors",
    link: "/studies",
  },
  {
    icon: <ForumIcon />,
    title: "Discussion forum",
    text: "Start a topic about a disease and get replies from doctors and other patients.",
    who: "Members",
    link: "/forum",
  },
  {
    icon: <VerifiedIcon />,
    title: "Doctor badges",
    text: "Replies from doctors are marked with a verified badge so patients know who to trust.",
    who: "Everyone",
    link: "/about",
  },
  {
    icon: <SearchIcon />,
    title: "Search and filter",
    text: "Find studies and discussions by disease, specialty or keyword in seconds.",
    who: "Everyone",
    link: "/studies",
  },
  {
    icon: <DarkModeIcon />,
    title: "Comfortable reading",
    text: "Light and dark mode, and a layout that works on phones, tablets and laptops.",
    who: "Everyone",
    link: "/",
  },
];

const Services = () => {
  return (
    <div>
      <PageHeader
        title="Our services"
        subtitle="Everything Dr. Online offers to patients and doctors."
      />

      <section className="container section">
        <div className="grid">
          {services.map((service) => (
            <Link to={service.link} className="card serviceCard" key={service.title}>
              <div className="serviceIcon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p className="muted">{service.text}</p>
              <span className={`who who-${service.who}`}>For: {service.who}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="compare card">
          <div>
            <h3>As a patient you can</h3>
            <ul>
              <li>Read every study and discussion</li>
              <li>Start new topics about your health questions</li>
              <li>Reply and share your experience</li>
            </ul>
          </div>
          <div>
            <h3>As a doctor you can</h3>
            <ul>
              <li>Everything a patient can do</li>
              <li>Publish recent studies about diseases</li>
              <li>Answer patients with a verified badge</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
