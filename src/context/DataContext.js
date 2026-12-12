// =====================================================================
// DataContext.js  —  Studies and forum topics (shared with the app)
// ---------------------------------------------------------------------
// Starting data comes from the JSON files in src/data.
// When a doctor adds a study, or anyone posts a topic or reply,
// we update the state AND save it in localStorage, so it is still
// there after refreshing the page.
// =====================================================================

import { createContext, useState, useEffect } from "react";
import studiesData from "../data/studies.json";
import topicsData from "../data/topics.json";
import { loadData, saveData, today } from "../utils/storage";

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [studies, setStudies] = useState(() => loadData("studies", studiesData));
  const [topics, setTopics] = useState(() => loadData("topics", topicsData));

  useEffect(() => {
    saveData("studies", studies);
  }, [studies]);

  useEffect(() => {
    saveData("topics", topics);
  }, [topics]);

  // A doctor publishes a new study (newest goes first)
  const addStudy = (study, doctor) => {
    const newStudy = {
      ...study,
      id: Date.now(),
      doctorId: doctor.id,
      date: today(),
      // split the text area into paragraphs on empty lines / new lines
      content: study.content.split("\n").filter((p) => p.trim() !== ""),
      readTime: Math.max(1, Math.round(study.content.split(" ").length / 200)),
    };
    setStudies([newStudy, ...studies]);
    return newStudy.id;
  };

  // Any logged-in user starts a new discussion topic
  const addTopic = (topic, user) => {
    const newTopic = {
      ...topic,
      id: Date.now(),
      authorName: user.name,
      authorRole: user.role,
      date: today(),
      replies: [],
    };
    setTopics([newTopic, ...topics]);
    return newTopic.id;
  };

  // Any logged-in user replies to a topic
  const addReply = (topicId, text, user) => {
    const reply = {
      id: Date.now(),
      authorName: user.name,
      authorRole: user.role,
      date: today(),
      text,
    };
    // .map() returns a NEW array: we only change the topic with this id
    setTopics(
      topics.map((t) =>
        t.id === topicId ? { ...t, replies: [...t.replies, reply] } : t
      )
    );
  };

  return (
    <DataContext.Provider
      value={{ studies, topics, addStudy, addTopic, addReply }}
    >
      {children}
    </DataContext.Provider>
  );
};
