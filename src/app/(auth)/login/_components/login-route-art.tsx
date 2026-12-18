// Decorative S-shaped route for the login page's brand panel.
// "xMaxYMid meet" fits the whole route to the panel height and pins it to the
// right; overflow-visible lets the dark tail run past the viewBox to the
// panel's left edge, where the panel's overflow-hidden clips it.
export function LoginRouteArt() {
  return (
    <svg
      viewBox="0 0 640 900"
      preserveAspectRatio="xMaxYMid meet"
      className="absolute inset-0 size-full overflow-visible"
      aria-hidden="true"
    >
      <path
        d="M700 120 H360 a150 150 0 0 0 0 300 h20 a150 150 0 0 1 0 300 H-2000"
        fill="none"
        stroke="#24345F"
        strokeWidth="28"
        strokeLinecap="round"
      />
      <path
        d="M700 120 H360 a150 150 0 0 0 0 300 h20 a150 150 0 0 1 0 300 H120"
        fill="none"
        stroke="#2F5BFF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle
        cx="560"
        cy="120"
        r="13"
        fill="#0F1B3D"
        stroke="#FFFFFF"
        strokeWidth="5"
      />
      <circle
        cx="210"
        cy="270"
        r="9"
        fill="#2F5BFF"
        stroke="#0F1B3D"
        strokeWidth="4"
      />
      <circle
        cx="530"
        cy="570"
        r="9"
        fill="#2F5BFF"
        stroke="#0F1B3D"
        strokeWidth="4"
      />
      <circle cx="120" cy="720" r="16" fill="#FFB21A" />
      <circle
        cx="120"
        cy="720"
        r="30"
        fill="none"
        stroke="#FFB21A"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
    </svg>
  );
}
