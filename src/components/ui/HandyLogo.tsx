const HandyLogo = ({ className = "w-10 h-10" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tree in background */}
      <g opacity="0.8">
        {/* Canopy */}
        <circle cx="50" cy="25" r="12" fill="hsl(var(--success))" />
        <circle cx="42" cy="28" r="10" fill="hsl(var(--success))" />
        <circle cx="58" cy="28" r="10" fill="hsl(var(--success))" />
        {/* Trunk */}
        <rect x="48" y="35" width="4" height="12" fill="hsl(var(--accent-orange))" />
      </g>

      {/* Spanner (wrench) - diagonal */}
      <g transform="rotate(-35 40 40)">
        {/* Handle */}
        <rect x="28" y="38" width="28" height="5" rx="2" fill="hsl(var(--primary))" />
        {/* Wrench head */}
        <path
          d="M28 36 a6 6 0 1 0 0 12"
          fill="hsl(var(--primary))"
        />
      </g>

      {/* Mop - opposite diagonal */}
      <g transform="rotate(35 60 50)">
        {/* Handle */}
        <rect x="58" y="28" width="3" height="20" rx="1" fill="hsl(var(--accent-orange))" />
        {/* Mop strands */}
        <path
          d="M55 48 q3 6 6 0 q3 6 6 0"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Electrical cable */}
      <path
        d="M50 60 Q65 64 78 60"
        stroke="hsl(var(--foreground))"
        strokeWidth="2"
        fill="none"
      />

      {/* Plug */}
      <g transform="translate(78,56)">
        <rect width="10" height="8" rx="2" fill="hsl(var(--foreground))" />
        <rect x="2" y="-3" width="2" height="4" fill="hsl(var(--foreground))" />
        <rect x="6" y="-3" width="2" height="4" fill="hsl(var(--foreground))" />
      </g>
    </svg>
  );
};

export default HandyLogo;
