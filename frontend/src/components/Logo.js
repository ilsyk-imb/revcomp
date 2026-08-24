function Logo({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17 2.1l4 4-4 4" />
      <path d="M3 12.9a9 9 0 0 1 15-6.7l3 2.7" />
      <path d="M7 21.9l-4-4 4-4" />
      <path d="M21 11.1a9 9 0 0 1-15 6.7l-3-2.7" />
    </svg>
  );
}

export default Logo;
