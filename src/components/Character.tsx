import { useState } from 'react';

export type CharacterName = 'arjun' | 'mira' | 'byte' | 'dev';
export type AnimationState =
  | 'idle'
  | 'wave'
  | 'jump'
  | 'celebrate'
  | 'point'
  | 'talk'
  | 'think';

interface CharacterProps {
  name: CharacterName;
  state?: AnimationState;
  className?: string;
}

const SKIN = ['#E8B48A', '#D69A6E', '#EFB38C', '#D9A176'];

/* ---------- shared animation styles ---------- */
const floatAnim = (dur: number, delay = 0) => ({
  animation: `lv-float ${dur}s ease-in-out ${delay}s infinite`,
});

const blinkAnim = (dur: number, delay = 0) => ({
  animation: `lv-blink ${dur}s ${delay}s infinite`,
});

const bounceAnim = (dur: number, delay = 0) => ({
  animation: `lv-bounce ${dur}s ease-in-out ${delay}s infinite`,
});

/* ============================================================
   ARJUN – blue hoodie, backpack, maths guy
   ============================================================ */
function Arjun({ state = 'idle', className = '' }: { state?: AnimationState; className?: string }) {
  const bodyAnim =
    state === 'jump'
      ? bounceAnim(0.7)
      : state === 'celebrate'
      ? bounceAnim(0.5)
      : floatAnim(3.5);
  return (
    <svg viewBox="0 0 200 260" className={className} style={bodyAnim} aria-label="Arjun character">
      <defs>
        <linearGradient id="arjun-hoodie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#527BFF" />
          <stop offset="100%" stopColor="#3A5EF0" />
        </linearGradient>
        <linearGradient id="arjun-pack" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9D55" />
          <stop offset="100%" stopColor="#F9822E" />
        </linearGradient>
      </defs>

      {/* backpack straps */}
      <path d="M65 110 Q70 160 78 185" stroke="#FF9D55" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M135 110 Q130 160 122 185" stroke="#FF9D55" strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* backpack body */}
      <rect x="52" y="140" width="96" height="80" rx="22" fill="url(#arjun-pack)" opacity="0.9" />
      <rect x="72" y="165" width="56" height="30" rx="12" fill="#FFCCAB" opacity="0.6" />

      {/* legs */}
      <rect x="80" y="205" width="16" height="42" rx="8" fill="#11172B" />
      <rect x="104" y="205" width="16" height="42" rx="8" fill="#11172B" />
      <ellipse cx="84" cy="248" rx="14" ry="7" fill="#1F2F78" />
      <ellipse cx="124" cy="248" rx="14" ry="7" fill="#1F2F78" />

      {/* hoodie body */}
      <path d="M60 130 Q60 100 100 96 Q140 100 140 130 L140 200 Q140 212 128 212 L72 212 Q60 212 60 200 Z" fill="url(#arjun-hoodie)" />
      {/* hoodie pocket */}
      <path d="M82 175 h36 v20 q0 6 -6 6 h-24 q-6 0 -6 -6 Z" fill="#3A5EF0" opacity="0.7" />
      {/* hoodie strings */}
      <line x1="88" y1="130" x2="86" y2="158" stroke="#83C9FF" strokeWidth="4" strokeLinecap="round" />
      <line x1="112" y1="130" x2="114" y2="158" stroke="#83C9FF" strokeWidth="4" strokeLinecap="round" />

      {/* left arm waves when state=wave */}
      {state === 'wave' || state === 'celebrate' ? (
        <g style={{ animation: 'lv-wave 0.8s ease-in-out infinite', transformOrigin: '140px 140px' }}>
          <path d="M138 130 Q160 120 168 100" stroke="url(#arjun-hoodie)" strokeWidth="18" fill="none" strokeLinecap="round" />
          <circle cx="170" cy="94" r="12" fill={SKIN[0]} />
        </g>
      ) : state === 'point' ? (
        <g>
          <path d="M138 135 Q162 140 175 138" stroke="url(#arjun-hoodie)" strokeWidth="18" fill="none" strokeLinecap="round" />
          <circle cx="180" cy="138" r="12" fill={SKIN[0]} />
        </g>
      ) : (
        <g>
          <path d="M63 132 Q50 160 58 185" stroke="url(#arjun-hoodie)" strokeWidth="18" fill="none" strokeLinecap="round" />
          <circle cx="58" cy="190" r="11" fill={SKIN[0]} />
          <path d="M138 132 Q150 162 144 186" stroke="url(#arjun-hoodie)" strokeWidth="18" fill="none" strokeLinecap="round" />
          <circle cx="145" cy="191" r="11" fill={SKIN[0]} />
        </g>
      )}

      {/* head */}
      <g style={state === 'talk' || state === 'think' ? floatAnim(2, 0.3) : {}}>
        <circle cx="100" cy="68" r="34" fill={SKIN[0]} />
        {/* hair */}
        <path d="M66 62 Q64 30 100 28 Q136 30 134 62 Q128 48 112 46 Q90 44 66 62 Z" fill="#11172B" />
        <path d="M70 40 Q84 26 108 30" stroke="#11172B" strokeWidth="8" fill="none" strokeLinecap="round" />
        {/* eyes */}
        {state === 'think' ? (
          <circle cx="86" cy="66" r="3.5" fill="#11172B" />
        ) : (
          <>
            <circle cx="86" cy="66" r="4.5" fill="#11172B" style={blinkAnim(4.2)} />
            <circle cx="114" cy="66" r="4.5" fill="#11172B" style={blinkAnim(4.2)} />
          </>
        )}
        {/* eyebrows */}
        <path d="M80 56 q6 -4 12 0" stroke="#11172B" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M108 56 q6 -4 12 0" stroke="#11172B" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* mouth */}
        {state === 'talk' ? (
          <ellipse cx="100" cy="84" rx="8" ry="6" fill="#7C3A2D" style={{ animation: 'lv-talk 0.6s ease-in-out infinite' }} />
        ) : state === 'think' ? (
          <path d="M92 84 q8 2 16 -2" stroke="#7C3A2D" strokeWidth="3" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M90 82 q10 8 20 0" stroke="#7C3A2D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        )}
        {/* cheeks */}
        <circle cx="74" cy="78" r="5" fill="#F9822E" opacity="0.25" />
        <circle cx="126" cy="78" r="5" fill="#F9822E" opacity="0.25" />
      </g>

      {/* floating maths symbol */}
      <text x="160" y="55" fontSize="20" fill="#527BFF" opacity="0.8" style={floatAnim(2.8, 0.5)}>π</text>
    </svg>
  );
}

/* ============================================================
   MIRA – purple/pink, creative science girl
   ============================================================ */
function Mira({ state = 'idle', className = '' }: { state?: AnimationState; className?: string }) {
  const bodyAnim =
    state === 'jump'
      ? bounceAnim(0.7)
      : state === 'celebrate'
      ? bounceAnim(0.5)
      : floatAnim(4, 0.4);
  return (
    <svg viewBox="0 0 200 260" className={className} style={bodyAnim} aria-label="Mira character">
      <defs>
        <linearGradient id="mira-dress" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#895BFF" />
          <stop offset="100%" stopColor="#B085FF" />
        </linearGradient>
      </defs>

      {/* legs */}
      <rect x="82" y="195" width="14" height="50" rx="7" fill="#D69A6E" />
      <rect x="106" y="195" width="14" height="50" rx="7" fill="#D69A6E" />
      <ellipse cx="86" cy="246" rx="13" ry="7" fill="#895BFF" />
      <ellipse cx="116" cy="246" rx="13" ry="7" fill="#895BFF" />

      {/* dress */}
      <path d="M70 128 Q100 116 130 128 L142 200 Q100 214 58 200 Z" fill="url(#mira-dress)" />
      <path d="M70 128 Q100 140 130 128 L134 150 Q100 162 66 150 Z" fill="#FF9D55" opacity="0.5" />

      {/* arms */}
      {state === 'wave' || state === 'celebrate' ? (
        <g style={{ animation: 'lv-wave 0.8s ease-in-out infinite', transformOrigin: '138px 140px' }}>
          <path d="M132 132 Q156 118 164 96" stroke="#895BFF" strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="166" cy="90" r="11" fill={SKIN[1]} />
        </g>
      ) : (
        <>
          <path d="M68 132 Q54 158 60 182" stroke="#895BFF" strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="60" cy="187" r="10" fill={SKIN[1]} />
          <path d="M132 132 Q146 158 140 182" stroke="#895BFF" strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="141" cy="187" r="10" fill={SKIN[1]} />
        </>
      )}

      {/* head */}
      <circle cx="100" cy="72" r="33" fill={SKIN[1]} />
      {/* hair – long with bun */}
      <path d="M64 76 Q58 34 100 30 Q142 34 136 76 Q140 92 132 104 L128 80 Q130 50 100 46 Q70 50 72 80 L68 104 Q60 92 64 76 Z" fill="#3B1F2B" />
      <circle cx="100" cy="30" r="12" fill="#3B1F2B" />
      {/* flower clip */}
      <circle cx="126" cy="42" r="6" fill="#FF9D55" />
      <circle cx="126" cy="42" r="2.5" fill="#FFF4EC" />
      {/* eyes */}
      <circle cx="87" cy="70" r="4.5" fill="#11172B" style={blinkAnim(3.8, 0.6)} />
      <circle cx="113" cy="70" r="4.5" fill="#11172B" style={blinkAnim(3.8, 0.6)} />
      {/* lashes */}
      <path d="M82 64 l-3 -2" stroke="#11172B" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 64 l3 -2" stroke="#11172B" strokeWidth="2" strokeLinecap="round" />
      {/* brows */}
      <path d="M81 60 q6 -4 12 -1" stroke="#3B1F2B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M107 59 q6 -3 12 1" stroke="#3B1F2B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* mouth */}
      {state === 'talk' ? (
        <ellipse cx="100" cy="88" rx="7" ry="6" fill="#7C3A2D" style={{ animation: 'lv-talk 0.6s ease-in-out infinite' }} />
      ) : (
        <path d="M91 86 q9 7 18 0" stroke="#7C3A2D" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      <circle cx="75" cy="82" r="5" fill="#FF9D55" opacity="0.3" />
      <circle cx="125" cy="82" r="5" fill="#FF9D55" opacity="0.3" />

      {/* floating atom */}
      <g transform="translate(158, 50)" style={floatAnim(3, 0.8)}>
        <circle r="5" fill="#FF9D55" />
        <ellipse rx="14" ry="6" fill="none" stroke="#895BFF" strokeWidth="2" />
        <ellipse rx="14" ry="6" fill="none" stroke="#895BFF" strokeWidth="2" transform="rotate(60)" />
        <ellipse rx="14" ry="6" fill="none" stroke="#895BFF" strokeWidth="2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

/* ============================================================
   BYTE – the robot assistant
   ============================================================ */
function Byte({ state = 'idle', className = '' }: { state?: AnimationState; className?: string }) {
  const bodyAnim =
    state === 'jump' || state === 'celebrate'
      ? bounceAnim(0.55)
      : floatAnim(3, 0.2);
  return (
    <svg viewBox="0 0 200 220" className={className} style={bodyAnim} aria-label="Byte the robot">
      <defs>
        <linearGradient id="byte-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#83C9FF" />
          <stop offset="100%" stopColor="#527BFF" />
        </linearGradient>
      </defs>

      {/* antenna */}
      <line x1="100" y1="20" x2="100" y2="38" stroke="#FF9D55" strokeWidth="5" strokeLinecap="round" style={floatAnim(1.5)} />
      <circle cx="100" cy="16" r="7" fill="#FF9D55" style={{ animation: 'lv-pulse 1.5s ease-in-out infinite' }} />

      {/* head */}
      <rect x="62" y="38" width="76" height="60" rx="20" fill="url(#byte-body)" />
      {/* screen face */}
      <rect x="72" y="48" width="56" height="40" rx="12" fill="#11172B" />
      {/* eyes on screen – expressive */}
      {state === 'celebrate' || state === 'jump' ? (
        <>
          <path d="M84 66 l6 6 m0 -6 l-6 6" stroke="#C6F36B" strokeWidth="3" strokeLinecap="round" />
          <path d="M110 66 l6 6 m0 -6 l-6 6" stroke="#C6F36B" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : state === 'think' ? (
        <>
          <circle cx="90" cy="68" r="4" fill="#C6F36B" />
          <circle cx="112" cy="66" r="4" fill="#C6F36B" />
        </>
      ) : (
        <>
          <circle cx="89" cy="68" r="5" fill="#C6F36B" style={blinkAnim(3.5)} />
          <circle cx="111" cy="68" r="5" fill="#C6F36B" style={blinkAnim(3.5)} />
          <circle cx="90.5" cy="66.5" r="1.5" fill="#11172B" />
          <circle cx="112.5" cy="66.5" r="1.5" fill="#11172B" />
        </>
      )}
      {/* mouth on screen */}
      {state === 'talk' ? (
        <rect x="92" y="78" width="16" height="7" rx="3.5" fill="#C6F36B" style={{ animation: 'lv-talk 0.5s ease-in-out infinite' }} />
      ) : state === 'celebrate' ? (
        <path d="M92 78 q8 8 16 0" stroke="#C6F36B" strokeWidth="3" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M93 80 q7 4 14 0" stroke="#C6F36B" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      {/* ear discs */}
      <circle cx="58" cy="66" r="8" fill="#FF9D55" />
      <circle cx="142" cy="66" r="8" fill="#FF9D55" />

      {/* body */}
      <rect x="72" y="102" width="56" height="52" rx="16" fill="url(#byte-body)" />
      <rect x="82" y="112" width="36" height="24" rx="8" fill="#11172B" opacity="0.85" />
      <text x="90" y="129" fontSize="12" fill="#83C9FF" fontFamily="monospace">&lt;/&gt;</text>

      {/* arms */}
      {state === 'wave' || state === 'celebrate' ? (
        <g style={{ animation: 'lv-wave 0.7s ease-in-out infinite', transformOrigin: '132px 115px' }}>
          <path d="M128 112 Q148 105 155 88" stroke="#527BFF" strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx="157" cy="83" r="9" fill="#FF9D55" />
        </g>
      ) : state === 'point' ? (
        <g>
          <path d="M128 118 Q150 122 165 120" stroke="#527BFF" strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx="170" cy="120" r="9" fill="#FF9D55" />
        </g>
      ) : (
        <>
          <path d="M72 115 Q58 130 62 148" stroke="#527BFF" strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx="62" cy="152" r="9" fill="#FF9D55" />
          <path d="M128 115 Q142 130 138 148" stroke="#527BFF" strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx="138" cy="152" r="9" fill="#FF9D55" />
        </>
      )}

      {/* hover thruster */}
      <ellipse cx="100" cy="172" rx="18" ry="6" fill="#FF9D55" opacity="0.4" style={{ animation: 'lv-pulse 1.2s ease-in-out infinite' }} />
      <ellipse cx="100" cy="176" rx="10" ry="4" fill="#C6F36B" opacity="0.5" />
    </svg>
  );
}

/* ============================================================
   DEV – sporty, headphones, confident
   ============================================================ */
function Dev({ state = 'idle', className = '' }: { state?: AnimationState; className?: string }) {
  const bodyAnim =
    state === 'jump'
      ? bounceAnim(0.7)
      : state === 'celebrate'
      ? bounceAnim(0.5)
      : floatAnim(3.8, 0.6);
  return (
    <svg viewBox="0 0 200 260" className={className} style={bodyAnim} aria-label="Dev character">
      <defs>
        <linearGradient id="dev-jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF9D55" />
          <stop offset="100%" stopColor="#F9822E" />
        </linearGradient>
      </defs>

      {/* legs */}
      <rect x="78" y="200" width="16" height="45" rx="8" fill="#26365F" />
      <rect x="106" y="200" width="16" height="45" rx="8" fill="#26365F" />
      <ellipse cx="82" cy="246" rx="14" ry="7" fill="#fff" stroke="#C6D0E8" strokeWidth="2" />
      <ellipse cx="118" cy="246" rx="14" ry="7" fill="#fff" stroke="#C6D0E8" strokeWidth="2" />

      {/* jacket */}
      <path d="M62 132 Q62 102 100 98 Q138 102 138 132 L138 196 Q138 206 128 206 L72 206 Q62 206 62 196 Z" fill="url(#dev-jacket)" />
      <line x1="100" y1="100" x2="100" y2="206" stroke="#E56A18" strokeWidth="3" />
      <path d="M86 132 L100 148 L114 132" fill="none" stroke="#E56A18" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

      {/* arms */}
      {state === 'wave' || state === 'celebrate' ? (
        <g style={{ animation: 'lv-wave 0.75s ease-in-out infinite', transformOrigin: '138px 140px' }}>
          <path d="M136 132 Q160 118 168 96" stroke="url(#dev-jacket)" strokeWidth="17" fill="none" strokeLinecap="round" />
          <circle cx="170" cy="90" r="12" fill={SKIN[3]} />
        </g>
      ) : state === 'point' ? (
        <g>
          <path d="M136 138 Q162 144 176 142" stroke="url(#dev-jacket)" strokeWidth="17" fill="none" strokeLinecap="round" />
          <circle cx="181" cy="142" r="12" fill={SKIN[3]} />
        </g>
      ) : (
        <>
          <path d="M64 134 Q50 162 58 186" stroke="url(#dev-jacket)" strokeWidth="17" fill="none" strokeLinecap="round" />
          <circle cx="58" cy="191" r="11" fill={SKIN[3]} />
          <path d="M136 134 Q150 162 142 186" stroke="url(#dev-jacket)" strokeWidth="17" fill="none" strokeLinecap="round" />
          <circle cx="143" cy="191" r="11" fill={SKIN[3]} />
        </>
      )}

      {/* head */}
      <circle cx="100" cy="68" r="33" fill={SKIN[3]} />
      {/* hair */}
      <path d="M68 60 Q70 34 100 32 Q130 34 132 60 Q120 44 100 44 Q80 44 68 60 Z" fill="#1B0F0A" />
      {/* headphones */}
      <path d="M64 58 Q100 18 136 58" stroke="#11172B" strokeWidth="9" fill="none" strokeLinecap="round" />
      <rect x="54" y="56" width="16" height="26" rx="8" fill="#527BFF" />
      <rect x="130" y="56" width="16" height="26" rx="8" fill="#527BFF" />
      {/* eyes */}
      <circle cx="87" cy="70" r="4.5" fill="#11172B" style={blinkAnim(4.5, 0.4)} />
      <circle cx="113" cy="70" r="4.5" fill="#11172B" style={blinkAnim(4.5, 0.4)} />
      {/* brows – confident */}
      <path d="M80 59 q7 -3 13 0" stroke="#1B0F0A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M107 59 q7 -3 13 0" stroke="#1B0F0A" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* mouth – confident smirk or talk */}
      {state === 'talk' ? (
        <ellipse cx="100" cy="85" rx="7" ry="6" fill="#7C3A2D" style={{ animation: 'lv-talk 0.6s ease-in-out infinite' }} />
      ) : (
        <path d="M91 83 q9 6 18 -1" stroke="#7C3A2D" strokeWidth="3" fill="none" strokeLinecap="round" />
      )}
      <circle cx="74" cy="80" r="5" fill="#F9822E" opacity="0.25" />
      <circle cx="126" cy="80" r="5" fill="#F9822E" opacity="0.25" />

      {/* floating trophy */}
      <g transform="translate(160, 45)" style={floatAnim(2.6, 0.4)}>
        <path d="M-8 -8 h16 v6 q0 8 -8 8 q-8 0 -8 -8 Z" fill="#C6F36B" />
        <path d="M-8 -6 h-4 q0 6 5 6 M8 -6 h4 q0 6 -5 6" stroke="#C6F36B" strokeWidth="2.5" fill="none" />
        <rect x="-3" y="6" width="6" height="4" fill="#C6F36B" />
        <rect x="-6" y="10" width="12" height="3" rx="1.5" fill="#C6F36B" />
      </g>
    </svg>
  );
}

const MAP: Record<CharacterName, (props: { state?: AnimationState; className?: string }) => JSX.Element> = {
  arjun: Arjun,
  mira: Mira,
  byte: Byte,
  dev: Dev,
};

export default function Character({ name, state = 'idle', className = 'w-48' }: CharacterProps) {
  const Cmp = MAP[name];
  return (
    <span
      className={`inline-block transition-transform duration-300 hover:scale-105 ${className}`}
      role="img"
      aria-label={`${name} character`}
    >
      <Cmp state={state} className="w-full h-auto" />
    </span>
  );
}
