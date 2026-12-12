// =====================================================================
// NotFound.js  —  Shown for any URL that doesn't match a route ("*")
// =====================================================================

import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="container section empty notFound">
      <h1>404</h1>
      <h2>This page doesn't exist</h2>
      <p className="muted">The link may be broken, or the page was moved.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
};

export default NotFound;
