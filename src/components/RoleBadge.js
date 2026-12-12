// =====================================================================
// RoleBadge.js  —  Small label that says "Doctor" or "Patient"
// ---------------------------------------------------------------------
// Doctors get a verified icon so patients can trust their replies.
// =====================================================================

import VerifiedIcon from "@mui/icons-material/Verified";

const RoleBadge = ({ role }) => {
  return (
    <span className={`badge badge-${role}`}>
      {role === "doctor" && <VerifiedIcon style={{ fontSize: 14 }} />}
      {role === "doctor" ? "Doctor" : "Patient"}
    </span>
  );
};

export default RoleBadge;
