/** A hat drawn in the same glass family as the portraits. */
export function SantaHat() {
  return (
    <g>
      <path d="M16 52 C20 22 36 6 62 20 C74 28 78 14 84 12 C86 26 74 34 66 38 C76 46 50 58 18 58 Z" fill="#E23B4A" />
      <path d="M28 34 C36 18 52 16 64 26" fill="none" stroke="#F8FBFF" strokeOpacity="0.45" strokeWidth="2" />
      <ellipse cx="36" cy="56" rx="26" ry="8" fill="#F4F7FB" />
      <ellipse cx="30" cy="54" rx="10" ry="3" fill="#FFFFFF" fillOpacity="0.65" />
      <circle cx="82" cy="16" r="8" fill="#F4F7FB" />
      <circle cx="79" cy="13" r="2.2" fill="#FFFFFF" fillOpacity="0.8" />
    </g>
  );
}

/** Leaves and berries, drawn to sit beside the hat. */
export function Holly() {
  return (
    <g>
      <ellipse cx="16" cy="26" rx="16" ry="8" fill="#1F6B3A" transform="rotate(-32 16 26)" />
      <ellipse cx="40" cy="26" rx="16" ry="8" fill="#2F8A4E" transform="rotate(32 40 26)" />
      <ellipse cx="22" cy="22" rx="10" ry="5" fill="#3D9A62" transform="rotate(-20 22 22)" />
      <ellipse cx="34" cy="22" rx="10" ry="5" fill="#46A86C" transform="rotate(18 34 22)" />
      <circle cx="28" cy="30" r="4.2" fill="#E23B4A" />
      <circle cx="20" cy="34" r="3.2" fill="#C4384A" />
      <circle cx="36" cy="34" r="3.4" fill="#E23B4A" />
      <circle cx="28" cy="36" r="2.6" fill="#F0717C" />
    </g>
  );
}
