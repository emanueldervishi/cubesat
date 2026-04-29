const leftStats = [
  { label: "ALTITUDE", value: "512.4 km", icon: "mountain" },
  { label: "HEADING", value: "128.7°", icon: "compass" },
  { label: "VELOCITY", value: "7.66 km/s", icon: "speed" },
  { label: "ORBIT", value: "LEO", icon: "orbit" },
];

const subsystemRows = [
  { name: "INA Power Sensor", status: "Online", tone: "green" },
  { name: "MPU Motion Sensor", status: "Online", tone: "green" },
  { name: "LM75A Temperature", status: "Online", tone: "green" },
  { name: "Magnetometer", status: "Offline", tone: "red" },
];

const i2cDevices = ["0x40", "0x48", "0x68"];

const solarServos = [
  { label: "SERVO 1", value: "0°" },
  { label: "SERVO 2", value: "0°" },
];

function Icon({ name }: { name: string }) {
  switch (name) {
    case "mountain":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18h18" />
          <path d="M5 18 10.2 9.7 13.4 14l2.2-3.4L19 18" />
          <path d="M9 8.2a1.1 1.1 0 1 0 2.2 0 1.1 1.1 0 0 0-2.2 0Z" />
        </svg>
      );
    case "compass":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M14.6 9.4 10 10l-.7 4.9 4.9-.6.4-4.9Z" />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 14a8 8 0 1 1 16 0" />
          <path d="M12 14 15.5 9.5" />
          <circle cx="12" cy="14" r="1" />
        </svg>
      );
    case "orbit":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M3 12c3-6 15-6 18 0-3 6-15 6-18 0Z" />
        </svg>
      );
    case "home":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11.5 12 5l8 6.5" />
          <path d="M6 10.8V19h12v-8.2" />
          <path d="M10 19v-5h4v5" />
        </svg>
      );
    case "dish":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5.8" />
          <path d="M12 12l4-4" />
          <path d="M5.5 18.5 8 16" />
        </svg>
      );
    case "pulse":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12h4l2.2-5 3.8 10 1.8-5H21" />
        </svg>
      );
    case "list":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 7h12" />
          <path d="M7 12h12" />
          <path d="M7 17h12" />
          <path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" />
        </svg>
      );
    case "settings":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z" />
          <path d="M4.8 12h2" />
          <path d="M17.2 12h2" />
          <path d="M12 4.8v2" />
          <path d="M12 17.2v2" />
        </svg>
      );
    case "help":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 17v.01" />
          <path d="M9.5 9a2.7 2.7 0 1 1 4.8 1.7c-.9 1-2.1 1.4-2.1 3" />
          <circle cx="12" cy="12" r="8.5" />
        </svg>
      );
    case "chip":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
          <path d="M9 9h6v6H9z" />
          <path d="M4 9h2M4 12h2M4 15h2M18 9h2M18 12h2M18 15h2M9 4v2M12 4v2M15 4v2M9 18v2M12 18v2M15 18v2" />
        </svg>
      );
    case "display":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="5" width="17" height="11" rx="2" />
          <path d="M8 19h8" />
        </svg>
      );
    case "refresh":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 12a8 8 0 1 1-2.2-5.5" />
          <path d="M20 4v4h-4" />
        </svg>
      );
    case "signal":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 18v-2" />
          <path d="M9 18v-5" />
          <path d="M13 18v-8" />
          <path d="M17 18V7" />
        </svg>
      );
    case "battery":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="7" width="14" height="10" rx="2" />
          <path d="M20 10v4" />
          <path d="M7 10v4M10 10v4M13 10v4" />
        </svg>
      );
    case "thermo":
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 6.5a2 2 0 0 1 4 0V13a4 4 0 1 1-4 0Z" />
          <path d="M12 14v-5" />
        </svg>
      );
    case "map":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21s6-4.7 6-10.1A6 6 0 0 0 6 10.9C6 16.3 12 21 12 21Z" />
          <circle cx="12" cy="10.4" r="2.2" />
        </svg>
      );
    case "antenna":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 12l-4 8h8l-4-8Z" />
          <path d="M8 18h8" />
          <path d="M9 4a6 6 0 0 0-3 5" />
          <path d="M15 4a6 6 0 0 1 3 5" />
        </svg>
      );
    case "grid":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="6" height="6" rx="1.2" />
          <rect x="14" y="4" width="6" height="6" rx="1.2" />
          <rect x="4" y="14" width="6" height="6" rx="1.2" />
          <rect x="14" y="14" width="6" height="6" rx="1.2" />
        </svg>
      );
    default:
      return null;
  }
}

function Satellite() {
  return (
    <div className="relative h-[110px] w-[170px] float-slow">
      <div className="absolute left-[50%] top-[42px] h-[30px] w-[34px] -translate-x-1/2 rounded-[8px] border border-sky-200/60 bg-gradient-to-br from-slate-200 to-slate-700 shadow-[0_0_24px_rgba(96,165,250,0.35)]">
        <div className="absolute inset-[6px] rounded-[4px] border border-slate-900/50 bg-slate-800/80" />
        <div className="absolute -top-[9px] left-[50%] h-[10px] w-[2px] -translate-x-1/2 rounded-full bg-sky-200/80" />
        <div className="absolute -top-[15px] left-[50%] h-[10px] w-[10px] -translate-x-1/2 rounded-full border border-sky-200/70 bg-slate-900/80" />
      </div>
      <div className="absolute left-0 top-[46px] h-[20px] w-[72px] -skew-x-[20deg] rounded-[6px] border border-sky-200/50 bg-gradient-to-r from-sky-950 via-blue-700/85 to-sky-400/70 shadow-[0_0_18px_rgba(59,130,246,0.35)]">
        <div className="absolute inset-1 rounded-[4px] opacity-40" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 9px), repeating-linear-gradient(rgba(255,255,255,0.18) 0 1px, transparent 1px 6px)" }} />
      </div>
      <div className="absolute right-0 top-[46px] h-[20px] w-[72px] skew-x-[20deg] rounded-[6px] border border-sky-200/50 bg-gradient-to-r from-sky-400/70 via-blue-700/85 to-sky-950 shadow-[0_0_18px_rgba(59,130,246,0.35)]">
        <div className="absolute inset-1 rounded-[4px] opacity-40" style={{ backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 9px), repeating-linear-gradient(rgba(255,255,255,0.18) 0 1px, transparent 1px 6px)" }} />
      </div>
      <div className="absolute bottom-[18px] right-[11px] h-12 w-1 rounded-full bg-cyan-300/80 shadow-[0_0_20px_rgba(34,211,238,0.7)]" />
      <div className="absolute bottom-[14px] right-[2px] h-4 w-4 rounded-full border border-cyan-200/70 bg-cyan-300/10 shadow-[0_0_12px_rgba(34,211,238,0.7)]" />
    </div>
  );
}

function EarthScene() {
  return (
    <div className="relative mx-auto aspect-square w-[min(66vw,620px)] max-w-full">
      <div className="absolute inset-[5%] rounded-full bg-[radial-gradient(circle_at_30%_26%,rgba(120,200,255,0.24),transparent_30%),radial-gradient(circle_at_52%_48%,rgba(10,23,45,0.9),rgba(2,8,18,1)_74%)] blur-[1px]" />
      <div className="absolute inset-[8%] rounded-full border border-sky-300/10 shadow-[0_0_110px_rgba(59,130,246,0.18)]" />

      <div className="absolute inset-[11%] overflow-hidden rounded-full border border-sky-200/24 bg-[radial-gradient(circle_at_36%_30%,rgba(42,116,227,0.98),rgba(10,28,54,0.99)_55%,rgba(1,7,17,1)_100%)] shadow-[inset_0_0_70px_rgba(155,202,255,0.18),0_0_110px_rgba(46,123,255,0.18)]">
        <svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full">
          <defs>
            <radialGradient id="earth-lit" cx="34%" cy="28%" r="62%">
              <stop offset="0%" stopColor="#7cc5ff" stopOpacity="0.96" />
              <stop offset="30%" stopColor="#2e78d8" stopOpacity="0.7" />
              <stop offset="63%" stopColor="#0b2550" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#020814" stopOpacity="1" />
            </radialGradient>
            <radialGradient id="earth-shadow" cx="72%" cy="58%" r="55%">
              <stop offset="0%" stopColor="rgba(2,8,18,0)" />
              <stop offset="54%" stopColor="rgba(2,8,18,0.08)" />
              <stop offset="100%" stopColor="rgba(2,8,18,0.76)" />
            </radialGradient>
            <filter id="cloud-soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="city-soft" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
            <filter id="atmosphere-soft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="12" />
            </filter>
            <clipPath id="earth-clip">
              <circle cx="500" cy="500" r="392" />
            </clipPath>
          </defs>

          <g clipPath="url(#earth-clip)">
            <rect width="1000" height="1000" fill="url(#earth-lit)" />
            <rect width="1000" height="1000" fill="url(#earth-shadow)" />

            <g opacity="0.92">
              <path d="M147 312c60-70 132-89 208-68 41 11 60 31 87 36 44 8 75-17 108-6 34 11 45 55 95 70 52 17 86-7 127 10 41 17 50 57 100 84 31 17 69 25 97 38 15 7 23 18 30 35-9 42-26 82-48 121-24 42-52 89-90 104-55 22-95-11-147-16-46-4-86 17-136 11-46-5-75-31-116-35-38-4-61 18-110 16-46-2-88-19-128-52-42-35-71-82-90-126-14-33-16-62-5-98 10-32 31-69 58-124Z" fill="#204a5f" opacity="0.88" />
              <path d="M543 190c49-32 89-32 132-15 22 9 41 29 69 28 32-1 53-19 87-12 36 8 52 37 78 59 20 17 38 28 52 51-14 20-35 29-53 28-23-2-44-22-77-19-31 3-55 25-88 31-37 7-72-7-103-30-30-21-62-31-92-48-29-17-34-54-5-73Z" fill="#2c6a6e" opacity="0.88" />
              <path d="M245 557c53-30 96-31 148-22 38 7 76 31 122 24 34-5 55-19 90-13 27 5 47 19 71 36 39 27 75 33 107 58 28 22 36 51 31 79-7 38-33 65-70 88-43 26-90 39-145 40-50 1-91-16-141-22-51-6-94 8-145-2-39-8-81-36-107-70-23-30-24-66-8-107 18-46 49-69 47-89Z" fill="#173b4b" opacity="0.9" />
            </g>

            <g filter="url(#cloud-soft)" opacity="0.45">
              <ellipse cx="318" cy="246" rx="148" ry="40" fill="#ecf7ff" />
              <ellipse cx="469" cy="422" rx="172" ry="48" fill="#dcefff" />
              <ellipse cx="684" cy="351" rx="132" ry="34" fill="#e6f3ff" />
              <ellipse cx="318" cy="615" rx="124" ry="36" fill="#eef6ff" />
            </g>

            <g filter="url(#city-soft)" opacity="0.9">
              <circle cx="287" cy="324" r="3" fill="#ffdf93" />
              <circle cx="310" cy="337" r="2.5" fill="#ffd166" />
              <circle cx="368" cy="360" r="2.5" fill="#ffd166" />
              <circle cx="406" cy="373" r="2.5" fill="#ffc94d" />
              <circle cx="454" cy="410" r="3" fill="#ffe19a" />
              <circle cx="504" cy="438" r="2.5" fill="#ffc94d" />
              <circle cx="548" cy="418" r="2.5" fill="#ffdf93" />
              <circle cx="612" cy="392" r="3" fill="#ffe19a" />
              <circle cx="639" cy="447" r="2.5" fill="#ffd166" />
              <circle cx="690" cy="480" r="2.5" fill="#ffe19a" />
              <circle cx="731" cy="523" r="3" fill="#ffdf93" />
              <circle cx="402" cy="598" r="2.5" fill="#ffd166" />
              <circle cx="457" cy="613" r="2.5" fill="#ffe19a" />
              <circle cx="515" cy="602" r="2.5" fill="#ffd166" />
              <circle cx="576" cy="570" r="2.5" fill="#ffdf93" />
              <circle cx="633" cy="555" r="2.5" fill="#ffd166" />
            </g>

            <g opacity="0.22" stroke="#d7eaff" strokeWidth="1.2">
              <ellipse cx="500" cy="500" rx="395" ry="395" fill="none" />
              <ellipse cx="500" cy="500" rx="300" ry="300" fill="none" />
              <ellipse cx="500" cy="500" rx="204" ry="204" fill="none" />
              <path d="M105 500h790" />
              <path d="M500 105v790" />
              <path d="M158 312c126 80 558 80 684 0" />
              <path d="M158 688c126-80 558-80 684 0" />
            </g>

            <circle cx="500" cy="500" r="392" fill="url(#earth-shadow)" opacity="0.95" />
          </g>

          <circle cx="500" cy="500" r="393" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="3" />
          <circle cx="500" cy="500" r="405" fill="none" stroke="rgba(92,164,255,0.18)" strokeWidth="10" filter="url(#atmosphere-soft)" opacity="0.9" />
        </svg>
      </div>

      <div className="absolute left-[8%] top-[24%] h-[46%] w-[40%] rounded-full bg-[radial-gradient(circle_at_45%_40%,rgba(255,208,115,0.12),transparent_42%)] blur-2xl" />
      <div className="absolute left-[19%] top-[18%] h-[55%] w-[55%] rounded-full border border-sky-300/14 opacity-80" />

      <svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full overflow-visible">
        <path d="M130 595C240 715 513 707 708 562C838 466 868 321 790 205" fill="none" stroke="rgba(68, 176, 255, 0.26)" strokeDasharray="8 10" strokeWidth="2" className="drift-right" />
        <path d="M152 605C276 687 538 680 695 560" fill="none" stroke="rgba(78, 183, 255, 0.95)" strokeWidth="4.5" strokeLinecap="round" className="pulse-soft" />
        <circle cx="692" cy="382" r="8" fill="#94dcff" filter="url(#atmosphere-soft)" />
      </svg>

      <div className="absolute left-[64%] top-[40%]">
        <Satellite />
      </div>

      <div className="absolute left-[73%] top-[38%] w-[220px] rounded-[18px] border border-sky-200/18 bg-[rgba(10,20,36,0.75)] px-4 py-3 text-left text-[13px] shadow-[0_20px_60px_rgba(0,0,0,0.42)] backdrop-blur-xl">
        <div className="mb-1 flex items-center gap-2 text-[15px] font-medium text-white">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
          Current Position
        </div>
        <p className="text-white/75">Lat: 37.7749° N</p>
        <p className="text-white/75">Lon: 122.4194° W</p>
        <p className="text-white/75">Alt: 512.4 km</p>
      </div>

      <div className="absolute left-[70%] top-[58%] h-8 w-8 rounded-full border border-sky-200/45 bg-sky-300/5 shadow-[0_0_22px_rgba(59,130,246,0.35)]" />
      <div className="absolute left-[69.4%] top-[57.1%] h-12 w-12 rounded-full border border-cyan-200/10 bg-cyan-300/5 blur-[0.5px]" />
    </div>
  );
}

function StatIcon({ name }: { name: string }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sky-200/12 bg-sky-300/6 text-sky-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)]">
      <Icon name={name} />
    </div>
  );
}

function MetricBlock({ label, value, icon, className = "" }: { label: string; value: string; icon: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 rounded-[22px] border border-sky-200/10 bg-[rgba(10,20,36,0.56)] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] backdrop-blur-xl ${className}`}>
      <StatIcon name={icon} />
      <div>
        <div className="text-[12px] font-semibold tracking-[0.18em] text-white/35">{label}</div>
        <div className="mt-1 text-[18px] font-medium text-white">{value}</div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040913] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(36,92,178,0.26),transparent_25%),radial-gradient(circle_at_50%_42%,rgba(12,53,110,0.35),transparent_35%),radial-gradient(circle_at_15%_12%,rgba(112,163,255,0.14),transparent_14%),radial-gradient(circle_at_86%_24%,rgba(112,163,255,0.14),transparent_14%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_8%,transparent_92%,rgba(255,255,255,0.03))]" />
      <div className="absolute inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(circle at 14% 22%, rgba(255,255,255,0.9) 0 1px, transparent 1.4px), radial-gradient(circle at 32% 74%, rgba(255,255,255,0.72) 0 1px, transparent 1.4px), radial-gradient(circle at 49% 19%, rgba(255,255,255,0.58) 0 1px, transparent 1.4px), radial-gradient(circle at 63% 63%, rgba(255,255,255,0.68) 0 1px, transparent 1.4px), radial-gradient(circle at 82% 41%, rgba(255,255,255,0.82) 0 1px, transparent 1.4px), radial-gradient(circle at 91% 17%, rgba(255,255,255,0.72) 0 1px, transparent 1.4px)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,transparent_38%,rgba(3,8,18,0.66)_100%)]" />

      <aside className="absolute left-0 top-0 z-20 flex h-full w-20 flex-col items-center justify-between border-r border-white/10 bg-[rgba(6,12,24,0.78)] px-3 py-4 backdrop-blur-2xl lg:w-24">
        <div className="flex h-14 w-14 items-center justify-center rounded-[18px] border border-sky-300/20 bg-[linear-gradient(180deg,rgba(28,58,110,0.9),rgba(9,16,30,0.9))] shadow-[0_0_30px_rgba(42,113,255,0.28)]">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rotate-45 rounded-[9px] border-[3px] border-blue-500/95 shadow-[0_0_18px_rgba(59,130,246,0.55)]" />
            <div className="absolute inset-[7px] rotate-45 rounded-[4px] border-[2px] border-cyan-300/65" />
          </div>
        </div>

        <nav className="flex flex-1 flex-col items-center justify-center gap-6 text-white/45">
          {[
            ["home", true],
            ["dish", false],
            ["pulse", false],
            ["list", false],
            ["settings", false],
          ].map(([name, active]) => (
            <button
              key={name as string}
              className={`flex h-12 w-12 items-center justify-center rounded-[14px] border transition-all ${active ? "border-blue-400/65 bg-blue-500/18 text-blue-200 shadow-[0_0_18px_rgba(59,130,246,0.45)]" : "border-transparent hover:border-white/10 hover:bg-white/5 hover:text-white/75"}`}
              aria-label={name as string}
            >
              <Icon name={name as string} />
            </button>
          ))}
        </nav>

        <button className="flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/10 text-white/65 hover:bg-white/5 hover:text-white">
          <Icon name="help" />
        </button>
      </aside>

      <main className="relative z-10 mx-auto flex min-h-screen max-w-[1680px] flex-col gap-3 px-4 pb-3 pl-24 pr-4 pt-4 xl:h-screen xl:overflow-hidden lg:px-6 lg:pl-28">
        <header className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <div className="text-[40px] font-semibold tracking-[-0.05em] text-white drop-shadow-[0_0_16px_rgba(255,255,255,0.12)] sm:text-[48px]">
              CubeSat Control
            </div>
            <div className="mt-1 text-[18px] text-white/58">Live telemetry and mission status</div>
          </div>

          <div className="flex flex-wrap gap-3 text-[14px]">
            {[
              ["chip", "Heltec WiFi LoRa 32 V3.2"],
              ["display", "Local Dashboard"],
              ["refresh", "Auto Refresh"],
            ].map(([icon, text]) => (
              <div key={text as string} className="flex items-center gap-3 rounded-full border border-sky-200/12 bg-[rgba(8,16,30,0.7)] px-5 py-3 text-white/86 shadow-[0_10px_35px_rgba(0,0,0,0.32)] backdrop-blur-xl">
                <span className="text-sky-100/85">
                  <Icon name={icon as string} />
                </span>
                <span>{text as string}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.85)]" />
              </div>
            ))}
          </div>
        </header>

        <section className="grid flex-1 grid-cols-1 gap-5 xl:grid-cols-[300px_minmax(0,1fr)_310px] xl:items-center">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {leftStats.map((stat) => (
              <MetricBlock key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} />
            ))}
            <div className="rounded-[28px] border border-sky-200/10 bg-[rgba(8,16,30,0.6)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:col-span-2 xl:col-span-1">
              <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/38">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]" />
                System Nominal
              </div>
              <div className="mt-6 text-[15px] text-white/70">UTC</div>
              <div className="text-[30px] font-medium tracking-[-0.05em] text-white">12:45:32</div>
              <div className="mt-1 text-[13px] text-white/45">May 24, 2025</div>
            </div>
          </div>

          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[34px] border border-transparent bg-[radial-gradient(circle_at_top,rgba(18,41,73,0.35),transparent_40%)] xl:min-h-[400px]">
            <EarthScene />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <div className="rounded-[26px] border border-sky-200/10 bg-[rgba(8,16,30,0.62)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:col-span-2 xl:col-span-1">
              <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/40">
                <Icon name="signal" />
                Signal Strength
              </div>
              <div className="flex items-center gap-4">
                <Icon name="signal" />
                <div className="text-[28px] font-medium tracking-[-0.04em] text-white">-67 dBm</div>
                <div className="ml-auto flex items-end gap-1.5">
                  {[10, 22, 32, 44, 60, 72].map((height, index) => (
                    <span key={height} className={`w-1.5 rounded-full ${index < 5 ? "bg-blue-400" : "bg-blue-700"}`} style={{ height }} />
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-sky-200/10 bg-[rgba(8,16,30,0.62)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:col-span-2 xl:col-span-1">
              <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/40">
                <Icon name="battery" />
                Battery Voltage
              </div>
              <div className="flex items-center gap-4">
                <Icon name="battery" />
                <div className="text-[28px] font-medium tracking-[-0.04em] text-white">7.82 V</div>
                <div className="ml-auto flex gap-1.5">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span key={index} className="h-6 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[26px] border border-sky-200/10 bg-[rgba(8,16,30,0.62)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl sm:col-span-2 xl:col-span-1">
              <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/40">
                <Icon name="thermo" />
                System Temp
              </div>
              <div className="flex items-center gap-4">
                <Icon name="thermo" />
                <div className="text-[28px] font-medium tracking-[-0.04em] text-white">26.87 °C</div>
                <div className="ml-auto h-0.5 w-16 rounded-full bg-blue-300/80 shadow-[0_0_10px_rgba(96,165,250,0.75)]" />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-8">
          <div className="rounded-[24px] border border-sky-200/10 bg-[rgba(8,16,30,0.68)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl lg:col-span-2">
            <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/42">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/15 bg-sky-300/6 text-sm text-sky-100">1</span>
              Subsystem Status
            </div>
            <div className="space-y-3">
              {subsystemRows.map((row) => (
                <div key={row.name} className="flex items-center gap-3 rounded-[16px] border border-white/6 bg-white/[0.03] px-4 py-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${row.tone === "green" ? "bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.85)]" : "bg-red-400 shadow-[0_0_12px_rgba(248,113,113,0.85)]"}`} />
                  <span className="text-white/85">{row.name}</span>
                  <span className={`ml-auto text-[14px] ${row.tone === "green" ? "text-emerald-400" : "text-red-400"}`}>{row.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-sky-200/10 bg-[rgba(8,16,30,0.68)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl lg:col-span-1">
            <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/42">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/15 bg-sky-300/6 text-sm text-sky-100">2</span>
              I2C Devices
              <span className="ml-auto text-sky-100/60"><Icon name="chip" /></span>
            </div>
            <div className="space-y-3">
              {i2cDevices.map((addr) => (
                <div key={addr} className="rounded-[16px] border border-white/6 bg-white/[0.03] px-4 py-4 text-[18px] text-white/86">{addr}</div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-sky-200/10 bg-[rgba(8,16,30,0.68)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl lg:col-span-1">
            <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/42">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/15 bg-sky-300/6 text-sm text-sky-100">3</span>
              Temperature
              <span className="ml-auto text-sky-100/60"><Icon name="thermo" /></span>
            </div>
            <div className="flex h-[232px] flex-col justify-between rounded-[18px] border border-white/6 bg-[linear-gradient(180deg,rgba(12,25,44,0.85),rgba(8,16,30,0.8))] p-5">
              <div>
                <div className="text-[44px] font-medium tracking-[-0.06em] text-blue-400">26.87<span className="text-[20px] align-top text-white/70">°C</span></div>
              </div>
              <div className="relative h-10">
                <svg viewBox="0 0 220 40" className="h-full w-full">
                  <path d="M5 28C22 28 24 14 36 14S57 30 71 30s20-18 34-18 18 16 34 16 22-12 34-12 24 15 36 15 18-8 31-8" fill="none" stroke="rgba(59,130,246,0.9)" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="197" cy="16" r="5" fill="rgba(125,211,252,0.95)" />
                </svg>
              </div>
              <div className="text-[14px] text-emerald-400"><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]" />Stable</div>
            </div>
          </div>

          <div className="rounded-[24px] border border-sky-200/10 bg-[rgba(8,16,30,0.68)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl lg:col-span-1">
            <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/42">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/15 bg-sky-300/6 text-sm text-sky-100">4</span>
              MPU Motion
              <span className="ml-auto text-sky-100/60"><Icon name="settings" /></span>
            </div>
            <div className="space-y-4 text-[16px]">
              {[
                ["Accel X", "-112", "text-blue-400"],
                ["Accel Y", "2864", "text-blue-400"],
                ["Accel Z", "19044", "text-blue-400"],
                ["Gyro X", "-1111", "text-orange-400"],
                ["Gyro Y", "354", "text-orange-400"],
                ["Gyro Z", "-253", "text-orange-400"],
              ].map(([name, value, tone]) => (
                <div key={name as string} className="flex items-center gap-3 border-b border-white/6 pb-2 last:border-0 last:pb-0">
                  <span className="text-white/72">{name as string}</span>
                  <span className={`ml-auto font-medium ${tone}`}>{value as string}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] border border-sky-200/10 bg-[rgba(8,16,30,0.68)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl lg:col-span-1">
            <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/42">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/15 bg-sky-300/6 text-sm text-sky-100">5</span>
              GPS Telemetry
              <span className="ml-auto text-sky-100/60"><Icon name="map" /></span>
            </div>
            <div className="flex h-[232px] flex-col items-center justify-center rounded-[18px] border border-white/6 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02),rgba(255,255,255,0.0)_60%)] text-center text-white/72">
              <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/8 bg-[radial-gradient(circle_at_center,rgba(20,34,58,0.8),rgba(6,13,24,0.96))]">
                <div className="absolute inset-4 rounded-full border border-white/8" />
                <div className="absolute inset-0 rounded-full border border-white/5" />
                <Icon name="antenna" />
              </div>
              <div className="mt-4 text-[16px]">Waiting for satellite fix</div>
              <div className="mt-1 text-[14px] text-white/46">Satellites: 0</div>
            </div>
          </div>

          <div className="rounded-[24px] border border-sky-200/10 bg-[rgba(8,16,30,0.68)] p-4 shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-xl lg:col-span-2">
            <div className="mb-4 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/42">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-sky-200/15 bg-sky-300/6 text-sm text-sky-100">6</span>
              Solar Panel Control
              <span className="ml-auto text-sky-100/60"><Icon name="grid" /></span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {solarServos.map((servo) => (
                <div key={servo.label} className="rounded-[18px] border border-white/6 bg-[linear-gradient(180deg,rgba(14,24,41,0.9),rgba(8,16,30,0.88))] p-4 text-center">
                  <div className="text-[13px] uppercase tracking-[0.16em] text-white/62">{servo.label}</div>
                  <div className="mt-2 flex justify-center">
                    <div className="relative h-32 w-32 rounded-full border border-white/10 bg-[radial-gradient(circle_at_center,rgba(18,30,50,0.96),rgba(8,16,30,0.96))] shadow-[inset_0_0_24px_rgba(255,255,255,0.04)]">
                      <div className="absolute inset-3 rounded-full border border-sky-200/18" />
                      <div className="absolute inset-3 rounded-full" style={{ backgroundImage: "conic-gradient(from 180deg, rgba(84,202,255,0.08) 0 20%, rgba(84,202,255,0.5) 20% 26%, transparent 26% 100%)" }} />
                      <div className="absolute inset-[22px] rounded-full border-t-4 border-cyan-300/80" />
                      <div className="absolute left-1/2 top-[14px] h-12 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.65)]" />
                      <div className="absolute inset-0 flex items-center justify-center text-[31px] font-medium text-white">{servo.value}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button className="rounded-[10px] border border-rose-400/70 bg-rose-500/5 px-3 py-3 text-[13px] text-white/90">Close Panels</button>
              <button className="rounded-[10px] border border-sky-300/55 bg-sky-500/5 px-3 py-3 text-[13px] text-white/90">Half Open</button>
              <button className="rounded-[10px] border border-emerald-400/55 bg-emerald-500/5 px-3 py-3 text-[13px] text-white/90">Full Open</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
