import type { ArtKind } from '../data';

function NovusArt() {
  const cx = 200;
  const cy = 170;
  const r = 110;
  const axes = [
    { label: 'Correctness', angle: -90 },
    { label: 'Communication', angle: 30 },
    { label: 'Composure', angle: 150 },
  ];
  const point = (angle: number, scale: number) => {
    const rad = (angle * Math.PI) / 180;
    return [cx + Math.cos(rad) * r * scale, cy + Math.sin(rad) * r * scale] as const;
  };
  const ring = (scale: number) => axes.map((axis) => point(axis.angle, scale).join(',')).join(' ');
  const shape = axes.map((axis, i) => point(axis.angle, [0.82, 0.62, 0.9][i]).join(',')).join(' ');

  return (
    <svg viewBox="0 0 400 340" role="img" aria-label="A three-axis radar: correctness, communication, composure">
      {[0.33, 0.66, 1].map((scale) => (
        <polygon key={scale} points={ring(scale)} className="art-ring" />
      ))}
      {axes.map((axis) => {
        const [x, y] = point(axis.angle, 1);
        return <line key={axis.label} x1={cx} y1={cy} x2={x} y2={y} className="art-ring" />;
      })}
      <polygon points={shape} className="art-fill" />
      {axes.map((axis, i) => {
        const [x, y] = point(axis.angle, [0.82, 0.62, 0.9][i]);
        return <circle key={axis.label} cx={x} cy={y} r="5" className="art-dot" />;
      })}
      <text x={cx} y="26" textAnchor="middle" className="art-text">
        Correctness
      </text>
      <text x="390" y="262" textAnchor="end" className="art-text">
        Communication
      </text>
      <text x="10" y="262" textAnchor="start" className="art-text">
        Composure
      </text>
    </svg>
  );
}

function BotArt() {
  const recruits = Array.from({ length: 12 }, (_, i) => ({ x: 40, y: 40 + i * 24 }));
  const seconds = Array.from({ length: 10 }, (_, i) => ({ x: 250, y: 40 + i * 26 }));
  const thirds = Array.from({ length: 5 }, (_, i) => ({ x: 340, y: 70 + i * 50 }));

  return (
    <svg viewBox="0 0 400 340" role="img" aria-label="Recruits flowing to ten second-year mentors, with a remainder to five third-year mentors">
      {recruits.map((recruit, i) => {
        const target = seconds[i % seconds.length];
        return <line key={i} x1={recruit.x} y1={recruit.y} x2={target.x} y2={target.y} className="art-line" />;
      })}
      {recruits.map((recruit, i) => (
        <circle key={i} cx={recruit.x} cy={recruit.y} r="6" className="art-dot-soft" />
      ))}
      {seconds.map((mentor, i) => (
        <circle key={i} cx={mentor.x} cy={mentor.y} r="9" className="art-dot" />
      ))}
      {thirds.map((mentor, i) => (
        <circle key={i} cx={mentor.x} cy={mentor.y} r="9" className="art-ring-dot" />
      ))}
      <text x="40" y="326" textAnchor="middle" className="art-text">
        Recruits
      </text>
      <text x="250" y="326" textAnchor="middle" className="art-text">
        Year 2
      </text>
      <text x="340" y="326" textAnchor="middle" className="art-text">
        Year 3
      </text>
    </svg>
  );
}

function CtfArt() {
  const lines = [
    { text: '$ apktool d challenge.apk', tone: 'cmd' },
    { text: '$ jadx -d out challenge.apk', tone: 'cmd' },
    { text: '$ adb logcat | grep -i flag', tone: 'cmd' },
    { text: '', tone: 'cmd' },
    { text: 'flag{...}', tone: 'flag' },
  ];
  return (
    <svg viewBox="0 0 400 340" role="img" aria-label="A terminal showing Android reverse-engineering commands">
      <rect x="20" y="30" width="360" height="280" rx="14" className="art-panel" />
      <circle cx="46" cy="56" r="5" className="art-dot-soft" />
      <circle cx="64" cy="56" r="5" className="art-dot-soft" />
      <circle cx="82" cy="56" r="5" className="art-dot-soft" />
      {lines.map((line, i) => (
        <text key={i} x="44" y={110 + i * 34} className={line.tone === 'flag' ? 'art-flag' : 'art-mono'}>
          {line.text}
        </text>
      ))}
      <g transform="translate(44 282)">
        <rect width="62" height="22" rx="11" className="art-chip" />
        <text x="31" y="15" textAnchor="middle" className="art-chip-text">
          Easy
        </text>
        <rect x="72" width="76" height="22" rx="11" className="art-chip" />
        <text x="110" y="15" textAnchor="middle" className="art-chip-text">
          Medium
        </text>
        <rect x="158" width="76" height="22" rx="11" className="art-chip" />
        <text x="196" y="15" textAnchor="middle" className="art-chip-text">
          Medium
        </text>
      </g>
    </svg>
  );
}

function ScamwallArt() {
  return (
    <svg viewBox="0 0 400 340" role="img" aria-label="A consent gate between on-device checking and the cloud, with a counter of cloud requests at zero">
      <rect x="16" y="30" width="150" height="260" rx="14" className="art-panel" />
      <text x="91" y="58" textAnchor="middle" className="art-text">
        On device
      </text>
      {['Rules', 'Gemini Nano', 'Verdict by code'].map((label, i) => (
        <g key={label}>
          <rect x="30" y={80 + i * 56} width="122" height="40" rx="10" className="art-chip" />
          <text x="91" y={105 + i * 56} textAnchor="middle" className="art-small">
            {label}
          </text>
        </g>
      ))}

      <line x1="166" y1="160" x2="186" y2="160" className="art-line" />
      <line x1="214" y1="160" x2="234" y2="160" className="art-line art-dash" />
      <line x1="200" y1="50" x2="200" y2="270" className="art-gate" />
      <rect x="186" y="150" width="28" height="22" rx="4" className="art-dot" />
      <path d="M191 150 v-8 a9 9 0 0 1 18 0 v8" className="art-shackle" />
      <text x="200" y="318" textAnchor="middle" className="art-text">
        You open the gate
      </text>

      <rect x="234" y="30" width="150" height="260" rx="14" className="art-panel art-dash" />
      <text x="309" y="58" textAnchor="middle" className="art-text">
        Cloud
      </text>
      <rect x="248" y="80" width="122" height="40" rx="10" className="art-chip" />
      <text x="309" y="105" textAnchor="middle" className="art-small">
        Redacted text
      </text>
      <rect x="248" y="136" width="122" height="40" rx="10" className="art-chip" />
      <text x="309" y="161" textAnchor="middle" className="art-small">
        Gemini
      </text>
      <text x="309" y="214" textAnchor="middle" className="art-text">
        Requests sent
      </text>
      <text x="309" y="262" textAnchor="middle" className="art-big">
        0
      </text>
    </svg>
  );
}

function AideArt() {
  return (
    <svg viewBox="0 0 400 340" role="img" aria-label="A phone showing a class-ended notification with Present, Bunked and Cancelled, and an attendance bar with a 75 percent mark">
      <rect x="110" y="10" width="180" height="320" rx="28" className="art-panel" />
      <rect x="180" y="22" width="40" height="6" rx="3" className="art-dot-soft" />
      <rect x="124" y="46" width="152" height="156" rx="14" className="art-card" />
      <text x="138" y="72" className="art-small art-strong">
        Attendance
      </text>
      <text x="138" y="90" className="art-tiny">
        Class just ended
      </text>
      <rect x="138" y="102" width="124" height="26" rx="13" className="art-chip-fill" />
      <text x="200" y="120" textAnchor="middle" className="art-chip-text-dark">
        Present
      </text>
      <rect x="138" y="134" width="124" height="26" rx="13" className="art-chip" />
      <text x="200" y="152" textAnchor="middle" className="art-chip-text">
        Bunked
      </text>
      <rect x="138" y="166" width="124" height="26" rx="13" className="art-chip" />
      <text x="200" y="184" textAnchor="middle" className="art-chip-text">
        Cancelled
      </text>

      <rect x="124" y="222" width="152" height="8" rx="4" className="art-bar" />
      <rect x="124" y="222" width="125" height="8" rx="4" className="art-bar-fill" />
      <line x1="238" y1="212" x2="238" y2="240" className="art-mark" />
      <text x="238" y="258" textAnchor="middle" className="art-tiny">
        75% rule
      </text>
      <text x="124" y="292" className="art-tiny">
        Classes you can still skip
      </text>
    </svg>
  );
}

function RailwayArt() {
  return (
    <svg viewBox="0 0 400 340" role="img" aria-label="A class diagram: an abstract Person inherited by Passenger and Admin, and a Train composed of Tickets">
      <rect x="130" y="24" width="140" height="54" rx="10" className="art-card" />
      <text x="200" y="45" textAnchor="middle" className="art-tiny">
        abstract
      </text>
      <text x="200" y="66" textAnchor="middle" className="art-small art-strong">
        Person
      </text>

      <polygon points="200,78 191,93 209,93" className="art-ring-dot" />
      <line x1="200" y1="93" x2="200" y2="112" className="art-gate" />
      <line x1="95" y1="112" x2="305" y2="112" className="art-gate" />
      <line x1="95" y1="112" x2="95" y2="136" className="art-gate" />
      <line x1="305" y1="112" x2="305" y2="136" className="art-gate" />

      <rect x="30" y="136" width="130" height="46" rx="10" className="art-card" />
      <text x="95" y="164" textAnchor="middle" className="art-small art-strong">
        Passenger
      </text>
      <rect x="240" y="136" width="130" height="46" rx="10" className="art-card" />
      <text x="305" y="164" textAnchor="middle" className="art-small art-strong">
        Admin
      </text>

      <rect x="30" y="236" width="130" height="46" rx="10" className="art-card" />
      <text x="95" y="264" textAnchor="middle" className="art-small art-strong">
        Train
      </text>
      <rect x="240" y="236" width="130" height="46" rx="10" className="art-card" />
      <text x="305" y="264" textAnchor="middle" className="art-small art-strong">
        Ticket
      </text>
      <line x1="176" y1="259" x2="240" y2="259" className="art-gate" />
      <polygon points="160,259 168,253 176,259 168,265" className="art-dot" />

      <text x="200" y="316" textAnchor="middle" className="art-tiny">
        Inheritance above, composition below
      </text>
    </svg>
  );
}

export function ProjectArt({ kind }: { kind: ArtKind }) {
  if (kind === 'novus') return <NovusArt />;
  if (kind === 'scamwall') return <ScamwallArt />;
  if (kind === 'aide') return <AideArt />;
  if (kind === 'railway') return <RailwayArt />;
  if (kind === 'bot') return <BotArt />;
  if (kind === 'ctf') return <CtfArt />;
  return null;
}
