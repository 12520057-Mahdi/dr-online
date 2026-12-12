// =====================================================================
// Logo.js  —  The Dr. Online logo drawn directly with SVG in JSX
// ---------------------------------------------------------------------
// The idea: a speech bubble (the forum, doctors and patients talking)
// with a heartbeat line inside it (health), and a small coral dot in the
// corner like an "online" status light.
// Colors match the theme: deep green, electric lime and coral.
//
// Drawing it in JSX (instead of importing a .svg file) means it always
// compiles, and we can change its size with a prop.
// Usage: <Logo size={40} />
// =====================================================================

const Logo = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    {/* Rounded square background */}
    <rect width="64" height="64" rx="18" fill="#0d3b2e" />

    {/* Speech bubble with a small tail at the bottom-left */}
    <path
      d="M22 14h20a10 10 0 0 1 10 10v10a10 10 0 0 1-10 10H28l-9 8v-8.5a10 10 0 0 1-7-9.5V24a10 10 0 0 1 10-10z"
      fill="#c8f169"
    />

    {/* Heartbeat (pulse) line inside the bubble */}
    <path
      d="M18 29h7l3-7 5 14 4-10 2 3h9"
      fill="none"
      stroke="#0d3b2e"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* "Online" dot — the green outline makes it look cut out of the bubble */}
    <circle cx="51" cy="13" r="7" fill="#ff6a4d" stroke="#0d3b2e" strokeWidth="3" />
  </svg>
);

export default Logo;
