export const profile = {
  firstName: 'Harinandh',
  lastName: 'Reddy',
  fullName: 'HarinandhReddy Areti',
  email: 'harinandhreddy@gmail.com',
  github: 'https://github.com/harinandhreddy0411',
  githubLabel: 'github.com/harinandhreddy0411',
  linkedin: 'https://www.linkedin.com/in/harinandhreddy',
  linkedinLabel: 'linkedin.com/in/harinandhreddy',
  cvPath: './HarinandhReddy_Areti_CV.pdf',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export type ArtKind = 'alumni' | 'travel' | 'scamwall' | 'speakout' | 'railway' | 'novus' | 'aide' | 'bot' | 'ctf';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  art: ArtKind;
  accent: string;
  kind: string;
  title: string;
  pitch: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  note?: string;
  image?: { src: string; alt: string; url: string; width: number; height: number };
}

export const projects: Project[] = [
  {
    id: 'alumni',
    art: 'alumni',
    accent: '#f2b84b',
    kind: 'Full-stack platform',
    title: 'Alumni Mentorship Matcher',
    pitch:
      'A platform that connects students with alumni mentors. The matching and the rules around it live inside the database, not in application code.',
    highlights: [
      'Mentors are ranked by shared skills, then same department, then rating, using a MySQL function (fn_match_score).',
      'Integrity is enforced by MySQL itself: 13 tables in BCNF, 14 triggers, 11 stored procedures and 5 views.',
      'Requests, chat, Jitsi meetings and reviews, with mentor capacity from 1 to 20 and an admin side for verification, invite codes and analytics.',
    ],
    stack: ['JavaScript', 'Node.js', 'Express', 'MySQL 8', 'GitHub Pages', 'Render', 'Aiven'],
    links: [
      { label: 'Live demo', href: 'https://harinandhreddy0411.github.io/alumni-mentorship-matcher/' },
      { label: 'Source', href: 'https://github.com/harinandhreddy0411/alumni-mentorship-matcher' },
    ],
    note: 'The API sleeps on free hosting, so the first request can take up to a minute.',
    image: {
      src: './projects/alumni.jpg',
      alt: 'Landing page of the Alumni Mentorship Matcher',
      url: 'harinandhreddy0411.github.io/alumni-mentorship-matcher',
      width: 1366,
      height: 820,
    },
  },
  {
    id: 'travel',
    art: 'travel',
    accent: '#3fc7b6',
    kind: 'AI trip planner',
    title: 'Travel Companion',
    pitch:
      'Plans a trip from a destination, a length and a style. The language model may only choose from places a map service has verified, and every rule is checked in code.',
    highlights: [
      'Gemini nominates place names, Geoapify verifies each one within 30 km, and the planner can only use the verified ones.',
      'Rules such as dinner every day, at most two museums a day and stops within about 4 km are validated in code, with up to three retries that list the exact problems.',
      'Routes are drawn on a Leaflet map. Known limits: no opening hours, ratings or prices yet, and a plan takes 20 to 45 seconds.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Gemini', 'Geoapify', 'Leaflet', 'Zod', 'Vercel'],
    links: [
      { label: 'Live demo', href: 'https://travel-companion-seven-gold.vercel.app' },
      { label: 'Source', href: 'https://github.com/harinandhreddy0411/travel-companion' },
    ],
    image: {
      src: './projects/travel.jpg',
      alt: 'A generated Hyderabad itinerary with a route map',
      url: 'travel-companion-seven-gold.vercel.app',
      width: 1400,
      height: 780,
    },
  },
  {
    id: 'scamwall',
    art: 'scamwall',
    accent: '#fb923c',
    kind: 'Hybrid AI, consent-first',
    title: 'Scamwall',
    pitch:
      'Paste a message you are unsure about and Scamwall checks it on your device and shows exactly why. Your text only goes to a cloud model after you read the redacted copy and open the gate yourself.',
    highlights: [
      'Built for the #BuildHybridAI 2026 hackathon on Firebase AI Logic. It pins the on-device and cloud models to separate modes, so nothing can fall back to the cloud silently, and every request is counted on screen.',
      'The verdict is decided by code, not by the AI. Rules mark each red flag as an exact piece of your text, and the AI can only add doubt, never make a message red.',
      'A rule treats text written to instruct an AI reader as a red flag in itself, and 24 prompt-injection cases are in the test harness.',
      'Results are reported honestly: 61 self-written messages, none of the scams shown as clear, and about 45% of the legitimate ones still ending at "Verify first". The README says this is not an accuracy benchmark.',
    ],
    stack: ['JavaScript', 'Vite', 'Firebase AI Logic', 'Gemini Nano', 'Gemini', 'App Check', 'Remote Config', 'Firebase Hosting'],
    links: [
      { label: 'Live app', href: 'https://scamwall-hybrid.web.app' },
      { label: 'Source', href: 'https://github.com/harinandhreddy0411/scamwall' },
    ],
    note: 'Best in desktop Chrome 139 or newer. The first on-device check takes about 20 seconds while the model wakes up.',
  },
  {
    id: 'speakout',
    art: 'speakout',
    accent: '#38bdf8',
    kind: 'Voice assistant',
    title: 'SpeakOut',
    pitch:
      'Ask about your credit cards, bills and EMIs by voice in English, Hinglish, Hindi or Telugu. It reads the answer back and hands a payment to your UPI app only after you confirm.',
    highlights: [
      'Understanding is rule-based, with no AI model and no keys. If two EMIs match a question it asks which one instead of guessing, and spoken Indian numbers such as "dedh lakh" are parsed exactly.',
      'Only an exact "Confirm pay" starts a payment hand-off, and any negation cancels it. Money is stored as integer paise from the screen to the UPI link.',
      'Unlocks an encrypted bank statement PDF in memory, reads its bills and EMIs, and prints a 22 pt large-print copy.',
      'Every browser gets its own private ledger that is deleted after 30 minutes of inactivity. 147 automated tests pass, and the README spells out what is real and what is a demo.',
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'pikepdf', 'pdfplumber', 'ReportLab', 'edge-tts', 'Docker', 'Render'],
    links: [
      { label: 'Live demo', href: 'https://speakout-voice-companion.onrender.com' },
      { label: 'Source', href: 'https://github.com/harinandhreddy0411/speakout' },
    ],
    note: 'A hackathon prototype: payments are a demo and the sample data is fictional. Free hosting means the first load can take about 50 seconds.',
    image: {
      src: './projects/speakout.jpg',
      alt: 'SpeakOut answering which bills are due this week',
      url: 'speakout-voice-companion.onrender.com',
      width: 1280,
      height: 780,
    },
  },
  {
    id: 'railway',
    art: 'railway',
    accent: '#2dd4bf',
    kind: 'Object-oriented design',
    title: 'Railway Reservation System',
    pitch:
      'A menu-driven Java console app where passengers search trains, pick a seat from a seat map, book and cancel tickets, and admins manage trains. It was built to apply object-oriented design to a real system, and everything it saves survives a restart.',
    highlights: [
      'An abstract Person is the base of Passenger and Admin, so login and contact details are written once. Train composes the tickets booked on it, and each Passenger keeps references to their own tickets.',
      'All business rules sit in one class, RailwaySystem: a seat can be booked once per train per journey date, a ticket can be cancelled only by its owner, once, and before departure, and a train with upcoming bookings cannot be deleted.',
      'Seat availability is derived from confirmed tickets, so there is one source of truth and a cancellation frees the seat by itself. Each ticket stores the train details as they were at booking time.',
      'Passwords are stored as salted PBKDF2 hashes, every rule violation is a custom checked exception, and 61 tests run with no extra libraries. Class, sequence and use-case diagrams are in the repository.',
    ],
    stack: ['Java', 'OOP', 'Java Collections', 'java.time', 'UML', 'File storage'],
    links: [{ label: 'Source', href: 'https://github.com/harinandhreddy0411/RailwayReservationSystem' }],
    note: 'A console application with file-based storage: there is no GUI, payment or refund step.',
  },
  {
    id: 'novus',
    art: 'novus',
    accent: '#a78bfa',
    kind: 'Interview practice',
    title: 'Novus AI Interview Simulator',
    pitch:
      'A mock-interview app that asks adaptive questions and scores each answer on what you said, how you said it and how steady you were.',
    highlights: [
      'Four role banks (software, data, frontend, behavioral) with ten topic-tagged questions each. Every topic is asked once, then the weakest topic is weighted higher.',
      'Scored on correctness (an LLM rubric), communication (pace, filler words, response delay) and composure (a face and timing proxy), shown as a radar plus per-topic bars.',
      'Sessions are saved per user in Supabase with row-level security, and the Gemini key stays server-side in an Edge Function.',
      'Face analysis runs on-device with a TensorFlow.js model trained on FER-2013 (about 58% accurate), so it is labelled a proxy rather than a verdict.',
    ],
    stack: ['JavaScript', 'Supabase', 'Gemini', 'TensorFlow.js', 'MediaPipe', 'Chart.js', 'Piston'],
    links: [{ label: 'Source', href: 'https://github.com/harinandhreddy0411/Novus-AI-Interview-Simulator' }],
  },
  {
    id: 'aide',
    art: 'aide',
    accent: '#f472b6',
    kind: 'Android app',
    title: 'Aide',
    pitch:
      'A personal Android app that runs my college day: timetable, attendance against the 75% rule and task reminders. It is built for one user on one phone, so it has no accounts and no backend.',
    highlights: [
      'After each class a notification asks Present, Bunked or Cancelled. Aide then shows each subject\'s percentage and how many classes you can still skip, or must attend, to stay at 75%.',
      'The timetable keeps labs apart from theory, asks about holidays the evening before, and loads a whole new semester from a single JSON file.',
      'Tasks take plain-language quick add, with optional Gemini planning using your own API key, which is stored encrypted with the Android Keystore. Home-screen widgets show what is next.',
      'Everything lives in a local SQLite database on the phone. The UI is flat and Instagram-inspired, with light and dark mode.',
    ],
    stack: ['Java', 'XML', 'Material 3', 'SQLite', 'Android Keystore', 'Gemini API', 'GitHub Actions'],
    links: [{ label: 'Source', href: 'https://github.com/harinandhreddy0411/Aide' }],
    note: 'Native Android, minSdk 26. Releases are built through a GitHub Actions pipeline.',
  },
  {
    id: 'bot',
    art: 'bot',
    accent: '#7bd88f',
    kind: 'Community tooling',
    title: 'Mentor assignment bot',
    pitch:
      'A Discord bot I built for the biOs Pentest Club that assigns new recruits to mentors the moment they join, fairly and without anyone running a script.',
    highlights: [
      'Recruits are divided equally among the ten second-year mentors first, and any remainder goes to the five third-year mentors.',
      'State is kept in JSON on disk, and the bot catches up on anyone it missed at startup.',
      'Fixed a bug where an interrupted run lost assignments, by saving after every single assignment and chunking the guild member list.',
    ],
    stack: ['Python', 'discord.py', 'JSON'],
    links: [],
    note: 'Built for the club, so there is no public repository.',
  },
  {
    id: 'ctf',
    art: 'ctf',
    accent: '#ff7a6b',
    kind: 'Security',
    title: 'Android CTF challenges',
    pitch:
      'Three Android reverse-engineering challenges written for a CTF: one easy and two medium, each shipped as an APK for players to pull apart.',
    highlights: [
      'Each challenge is a self-contained APK: one easy and two medium, so there is a way in for newcomers and something to chew on for the rest.',
      'Day-to-day tooling for this kind of work: jadx, apktool and ADB.',
    ],
    stack: ['Android', 'Java', 'jadx', 'apktool', 'ADB'],
    links: [],
    note: 'Challenge names are left out on purpose.',
  },
];

export interface PullRequest {
  repo: string;
  number: number;
  title: string;
  detail: string;
  status: string;
  href: string;
}

export const pullRequests: PullRequest[] = [
  {
    repo: 'kyverno/policies',
    number: 1496,
    title: 'Strict seccomp inheritance in a CEL policy',
    detail: 'A fix for how a CEL policy handled strict seccomp inheritance.',
    status: 'Merged',
    href: 'https://github.com/kyverno/policies/pull/1496',
  },
  {
    repo: 'kyverno/kyverno',
    number: 16259,
    title: 'JMESPath crash on a missing key',
    detail:
      'A scoped logical-OR evaluator that is recursive for nested expressions, backed by 11 test cases and reworked through three rounds of maintainer review.',
    status: 'Opened',
    href: 'https://github.com/kyverno/kyverno/pull/16259',
  },
  {
    repo: 'kyverno/kyverno',
    number: 16660,
    title: 'Prometheus workqueue metrics for the background controller',
    detail: 'Routes the metrics into the exposed registry, with the endpoint output checked locally.',
    status: 'Opened',
    href: 'https://github.com/kyverno/kyverno/pull/16660',
  },
];

export const openSourceNotes = [
  'Proposed stronger mTLS certificate verification in the webhook server. The maintainers asked for a formal Kyverno Design Proposal instead.',
  'Invited by a maintainer to present at a Kyverno community meeting.',
];

export const education = [
  {
    school: 'Amrita Vishwa Vidyapeetham, Amritapuri',
    detail: 'B.Tech, Computer Science and Engineering',
    when: '2025 to 2029',
    score: 'CGPA 9.01 / 10',
  },
  {
    school: 'Sri Chaitanya Junior College',
    detail: 'Class 12',
    when: '',
    score: '97.4%',
  },
  {
    school: "St. Peter's School",
    detail: 'CBSE, Class 10',
    when: '',
    score: '96.4%',
  },
];

export const coursework = [
  'Object-Oriented Programming (Java)',
  'DBMS and SQL',
  'Data Structures and Algorithms',
  'Python',
  'C++',
  'Discrete Mathematics',
];

export const beyondClass = [
  { title: 'biOs Pentest Club', detail: 'Former member' },
  { title: 'ACM Student Chapter', detail: 'Former member for about six months; completed the ACM Bridge Course on programming fundamentals' },
  { title: 'College hockey team', detail: 'Played in inter- and intra-college tournaments' },
  { title: 'Amrita Annual Sports Meet 2026', detail: 'Participant' },
];

export const skillGroups = [
  { badge: 'Co', label: 'Languages', items: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'Go', 'SQL', 'HTML and CSS'] },
  { badge: 'Fe', label: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'Leaflet', 'Chart.js'] },
  { badge: 'Be', label: 'Backend and data', items: ['Node.js', 'Express', 'FastAPI', 'MySQL', 'SQLite', 'Supabase', 'Firebase', 'REST APIs', 'Zod'] },
  { badge: 'Ai', label: 'AI and ML tooling', items: ['Gemini API', 'Firebase AI Logic', 'Gemini Nano (on-device)', 'TensorFlow.js', 'MediaPipe'] },
  { badge: 'Cl', label: 'Cloud and delivery', items: ['Git and GitHub', 'Docker', 'Linux', 'Vercel', 'Render', 'Firebase Hosting', 'GitHub Pages', 'Kubernetes policy with Kyverno'] },
  { badge: 'Se', label: 'Security', items: ['Android reverse engineering', 'Android apps (Java, Material 3)', 'jadx', 'apktool', 'ADB', 'CTF design'] },
];
