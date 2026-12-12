// =====================================================================
// Avatar.js  —  Round avatar with the person's initials
// ---------------------------------------------------------------------
// Props (destructured):
//   name -> "Karim Haddad"  -> shows "KH"
//   role -> "doctor" (teal) or "patient" (amber)
//   size -> "small" | "medium" | "large"
// Usage: <Avatar name="Karim Haddad" role="doctor" size="large" />
// =====================================================================

import { initials } from "../utils/storage";

const Avatar = ({ name, role, size = "medium" }) => {
  return <span className={`avatar ${role} ${size}`}>{initials(name)}</span>;
};

export default Avatar;
