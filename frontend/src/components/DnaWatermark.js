function DnaWatermark({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 600"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M50,0 C80,50 80,100 50,150 C20,200 20,250 50,300 C80,350 80,400 50,450 C20,500 20,550 50,600" />
        <path d="M50,0 C20,50 20,100 50,150 C80,200 80,250 50,300 C20,350 20,400 50,450 C80,500 80,550 50,600" />
        <line x1="65" y1="75" x2="35" y2="75" />
        <line x1="35" y1="225" x2="65" y2="225" />
        <line x1="65" y1="375" x2="35" y2="375" />
        <line x1="35" y1="525" x2="65" y2="525" />
      </g>
    </svg>
  );
}

export default DnaWatermark;
