// =====================================================================
// ScrollToTop.js  —  Scroll to the top whenever the page (URL) changes
// ---------------------------------------------------------------------
// useLocation gives the current URL. useEffect runs every time
// "pathname" changes, and scrolls the window back to the top.
// It draws nothing on the screen (returns null).
// =====================================================================

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
