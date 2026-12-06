const INK = '#1C1514';

export function BluePenProp({
  withCap = false,
  inkSmudge = true,
  className = '',
}: {
  withCap?: boolean;
  inkSmudge?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 100" className={className} role="img" aria-label="Blue ball pen">
      {/* Pen Body */}
      <rect x="30" y="38" width="190" height="24" rx="6" fill="#E0F2FE" stroke={INK} strokeWidth="3.5" />
      {/* Internal Blue Refill */}
      <rect x="44" y="47" width="166" height="6" rx="3" fill="#1D4ED8" />
      {/* Blue Grip + Optional Ink Smudge */}
      <rect x="190" y="37" width="38" height="26" rx="4" fill="#2563EB" stroke={INK} strokeWidth="3.2" />
      {inkSmudge && <ellipse cx="208" cy="48" rx="6" ry="3.5" fill="#1E3A8A" opacity="0.7" />}
      {/* Cone & Nib */}
      <polygon points="228,38 256,47 256,53 228,62" fill="#CBD5E1" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="258" cy="50" r="2.5" fill="#1E3A8A" />
      {/* Rear End Plug */}
      <rect x="20" y="40" width="14" height="20" rx="4" fill="#1D4ED8" stroke={INK} strokeWidth="3" />

      {/* Mismatched Transparent Chewed Cap */}
      {withCap && (
        <g transform="translate(216, 33)">
          <rect x="0" y="0" width="58" height="34" rx="8" fill="#E2E8F0" fillOpacity="0.58" stroke={INK} strokeWidth="3.2" />
          <path d="M12 0 L48 0 L52 -8 L16 -8 Z" fill="#CBD5E1" stroke={INK} strokeWidth="2.6" />
          {/* Tiny chew marks */}
          <path d="M6 10 L10 14 M6 22 L10 18" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function GeometryBoxProp({ open = false, className = '' }: { open?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 260 150" className={className} role="img" aria-label="Worn plastic geometry box">
      {/* Base */}
      <rect x="24" y="68" width="212" height="58" rx="10" fill="#60A5FA" stroke={INK} strokeWidth="3.5" />
      <rect x="34" y="78" width="192" height="38" rx="6" fill="#1E3A8A" opacity="0.22" />
      {/* Pencils & Scale peeking inside */}
      {open && (
        <g>
          <rect x="44" y="56" width="130" height="12" rx="3" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          <rect x="52" y="46" width="150" height="10" rx="2" fill="#E2E8F0" stroke={INK} strokeWidth="2.2" />
        </g>
      )}
      {/* Lid */}
      <g transform={open ? 'translate(0, -34) rotate(-8 24 68)' : undefined}>
        <rect x="20" y="52" width="220" height="24" rx="8" fill="#93C5FD" stroke={INK} strokeWidth="3.5" />
        <rect x="78" y="59" width="104" height="10" rx="4" fill="#FFFFFF" opacity="0.65" />
      </g>
    </svg>
  );
}

export function SteelTiffinProp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" className={className} role="img" aria-label="Steel tiffin box">
      <ellipse cx="90" cy="154" rx="58" ry="10" fill="#0F172A" opacity="0.18" />
      <rect x="42" y="62" width="96" height="86" rx="14" fill="#CBD5E1" stroke={INK} strokeWidth="3.5" />
      <rect x="48" y="70" width="20" height="72" rx="6" fill="#F8FAFC" opacity="0.55" />
      <line x1="42" y1="98" x2="138" y2="98" stroke={INK} strokeWidth="2.6" />
      <line x1="42" y1="124" x2="138" y2="124" stroke={INK} strokeWidth="2.6" />
      <rect x="38" y="48" width="104" height="18" rx="8" fill="#E2E8F0" stroke={INK} strokeWidth="3.5" />
      <path d="M40 66 L40 132 M140 66 L140 132" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
      <path d="M68 48 C68 32 112 32 112 48" fill="none" stroke={INK} strokeWidth="3.5" />
    </svg>
  );
}

export function BlackSockProp({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 140" className={className} role="img" aria-label="Black school sock">
      <path
        d="M52 20 L84 20 L84 84 L112 104 Q122 114 114 124 Q104 132 90 124 L52 96 Z"
        fill="#1E293B"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <rect x="52" y="20" width="32" height="14" fill="#475569" stroke={INK} strokeWidth="3" />
    </svg>
  );
}

export function BicycleProp({
  wheelAngle = 0,
  className = '',
}: {
  wheelAngle?: number;
  className?: string;
}) {
  const spokes = [0, 45, 90, 135];
  return (
    <svg viewBox="0 0 360 220" className={className} role="img" aria-label="School bicycle">
      {[82, 276].map((cx) => (
        <g key={cx} transform={`rotate(${wheelAngle} ${cx} 154)`}>
          <circle cx={cx} cy="154" r="48" fill="none" stroke={INK} strokeWidth="7" />
          <circle cx={cx} cy="154" r="42" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
          {spokes.map((a) => (
            <line
              key={a}
              x1={cx - 42}
              y1="154"
              x2={cx + 42}
              y2="154"
              stroke="#CBD5E1"
              strokeWidth="2"
              transform={`rotate(${a} ${cx} 154)`}
            />
          ))}
          <circle cx={cx} cy="154" r="6" fill="#475569" stroke={INK} strokeWidth="2.4" />
        </g>
      ))}
      {/* Frame */}
      <path
        d="M82 154 L154 154 L224 84 L128 84 Z M154 154 L122 68 M224 84 L276 154"
        fill="none"
        stroke="#2563EB"
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Seat & Handlebar */}
      <path d="M108 66 L138 66" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M214 66 L236 66 L244 76" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <circle cx="154" cy="154" r="12" fill="#94A3B8" stroke={INK} strokeWidth="3" />
    </svg>
  );
}
