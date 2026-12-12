// =====================================================================
// About.js  —  About the platform  (URL: "/about")
// ---------------------------------------------------------------------
// - Mission + values
// - "Meet our doctors": every user whose role is "doctor", rendered
//   with .map() into DoctorCard components (props)
// - The developer of the project
// =====================================================================

import { useContext } from "react";
import FavoriteIcon from "@mui/icons-material/Favorite";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import PeopleIcon from "@mui/icons-material/People";
import { AuthContext } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";
import Avatar from "../components/Avatar";
import "../styles/About.css";

// Small component used only on this page — receives props by destructuring
const DoctorCard = ({ name, specialty, years, bio }) => (
  <div className="card doctorCard">
    <Avatar name={name} role="doctor" size="large" />
    <h3>Dr. {name}</h3>
    <span className={`tag tag-${specialty}`}>{specialty}</span>
    {years && <p className="muted small">{years} years of experience</p>}
    {bio && <p className="muted">{bio}</p>}
  </div>
);

const values = [
  {
    icon: <FavoriteIcon />,
    title: "Patients first",
    text: "Every feature is built so patients understand their health better.",
  },
  {
    icon: <VerifiedUserIcon />,
    title: "Trusted answers",
    text: "Doctor accounts carry a badge, so you always know who is answering.",
  },
  {
    icon: <PeopleIcon />,
    title: "Community",
    text: "Patients learn from each other's experience, not only from doctors.",
  },
];

const About = () => {
  const { users } = useContext(AuthContext);
  const doctors = users.filter((u) => u.role === "doctor");

  return (
    <div>
      <PageHeader
        title="About Dr. Online"
        subtitle="A place where medical research meets real patients' questions."
      />

      <section className="container section aboutIntro">
        <div>
          <h2 className="sectionTitle">Our mission</h2>
          <p>
            New medical studies are published every day, but most patients never
            hear about them, or find them too hard to read. At the same time,
            patients have questions that don't always fit into a short clinic visit.
          </p>
          <p>
            Dr. Online solves both problems. Doctors post recent studies about a
            disease in simple language, and doctors and patients discuss health
            topics together in an open forum.
          </p>
        </div>
        <div className="values">
          {values.map((v) => (
            <div className="value" key={v.title}>
              <span className="valueIcon">{v.icon}</span>
              <div>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="sectionTitle">Meet our doctors</h2>
        <div className="grid">
          {doctors.map((d) => (
            <DoctorCard
              key={d.id}
              name={d.name}
              specialty={d.specialty}
              years={d.years}
              bio={d.bio}
            />
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="sectionTitle">The project</h2>
        <div className="card developer">
          <Avatar name="Mahdi Haidar" role="patient" size="large" />
          <div>
            <h3>Mahdi Bassam Haidar</h3>
            <p className="muted">
              Designed and developed by Mahdi Bassam Haidar for CSCI426 Advanced
              Web Programming at the Lebanese International University. Built
              with React, React Router and plain CSS.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
