"use client";

import { ReactNode, useEffect, useState } from "react";

import SatelliteTrackingGlobe from "@/components/Globe";
import {
  buildTelemetryResponse,
  type TelemetryResponse,
} from "@/lib/telemetry";

const subsystemRows = [
  { name: "INA Power Sensor", status: "Online", tone: "green" },
  { name: "MPU Motion Sensor", status: "Online", tone: "green" },
  { name: "LM75A Temperature", status: "Online", tone: "green" },
  { name: "Magnetometer", status: "Offline", tone: "red" },
];

const DEG = "\u00B0";

function formatIntegerValue(value: number) {
  return `${Math.round(value)}`;
}

function formatTimeParts(timestamp: string) {
  const date = new Date(timestamp);

  return {
    time: new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "UTC",
    }).format(date),
    date: new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(date),
  };
}

function getSignalLabel(signalDbm: number) {
  if (signalDbm >= -70) return "Stable LoRa link";
  if (signalDbm >= -85) return "Moderate LoRa link";
  return "Weak LoRa link";
}

function getTempLabel(tempC: number) {
  if (tempC <= 32) return "Stable";
  if (tempC <= 38) return "Warm";
  return "High";
}

function getSignalBars(signalDbm: number) {
  if (signalDbm >= -70) return 6;
  if (signalDbm >= -78) return 5;
  if (signalDbm >= -86) return 4;
  if (signalDbm >= -94) return 3;
  if (signalDbm >= -102) return 2;
  return 1;
}

function useTelemetrySnapshot() {
  const [snapshot, setSnapshot] = useState<TelemetryResponse>(() => buildTelemetryResponse());

  useEffect(() => {
    let cancelled = false;

    const loadSnapshot = async () => {
      try {
        const response = await fetch("/api/telemetry", { cache: "no-store" });

        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as TelemetryResponse;

        if (!cancelled) {
          setSnapshot(data);
        }
      } catch {
        // Keep rendering the last known or fallback telemetry.
      }
    };

    loadSnapshot();
    const intervalId = window.setInterval(loadSnapshot, 3_000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  return snapshot;
}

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
    default:
      return null;
  }
}

function MissionPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-white/[0.075] bg-[linear-gradient(180deg,rgba(12,24,44,0.74),rgba(4,10,22,0.82))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-2xl ${className}`}
    >
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/25 to-transparent" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-sky-400/[0.055] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-blue-500/[0.035] blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  );
}

function PanelTitle({
  number,
  title,
  icon,
}: {
  number: string;
  title: string;
  icon?: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-200/[0.14] bg-sky-300/[0.06] text-[12px] font-semibold text-sky-100">
        {number}
      </span>

      <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/42">
        {title}
      </div>

      {icon && (
        <span className="ml-auto text-sky-100/55">
          <Icon name={icon} />
        </span>
      )}
    </div>
  );
}

function StatusRow({
  name,
  status,
  tone,
}: {
  name: string;
  status: string;
  tone: string;
}) {
  const isOnline = tone === "green";

  return (
    <div className="group flex items-center gap-3 rounded-[18px] border border-white/[0.06] bg-white/[0.035] px-4 py-3.5 transition hover:bg-white/[0.055]">
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          isOnline
            ? "bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.85)]"
            : "bg-red-400 shadow-[0_0_14px_rgba(248,113,113,0.85)]"
        }`}
      />

      <span className="text-[15px] text-white/82">{name}</span>

      <span
        className={`ml-auto rounded-full border px-3 py-1 text-[12px] font-medium ${
          isOnline
            ? "border-emerald-300/[0.18] bg-emerald-400/[0.08] text-emerald-300"
            : "border-red-300/[0.18] bg-red-400/[0.08] text-red-300"
        }`}
      >
        {status}
      </span>
    </div>
  );
}

function MotionRow({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "blue" | "orange";
}) {
  return (
    <div className="flex items-center gap-3 border-b border-white/[0.06] pb-2.5 last:border-0 last:pb-0">
      <span className="text-[14px] text-white/52">{label}</span>
      <span
        className={`ml-auto text-[15px] font-semibold ${
          tone === "blue" ? "text-sky-300" : "text-orange-300"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function ServoDial({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[22px] border border-white/[0.065] bg-[linear-gradient(180deg,rgba(14,25,43,0.86),rgba(5,12,24,0.9))] p-4 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]">
      <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white/45">
        {label}
      </div>

      <div className="mt-3 flex justify-center">
        <div className="relative h-36 w-36 rounded-full border border-white/[0.08] bg-[radial-gradient(circle_at_center,rgba(18,31,52,0.98),rgba(5,12,24,0.96))] shadow-[inset_0_0_30px_rgba(255,255,255,0.045),0_20px_45px_rgba(0,0,0,0.32)]">
          <div className="absolute inset-3 rounded-full border border-sky-200/[0.14]" />
          <div
            className="absolute inset-4 rounded-full"
            style={{
              backgroundImage:
                "conic-gradient(from 180deg, rgba(125,211,252,0.06) 0 19%, rgba(125,211,252,0.55) 19% 25%, transparent 25% 100%)",
            }}
          />
          <div className="absolute inset-[24px] rounded-full border-t-4 border-cyan-300/80" />
          <div className="absolute left-1/2 top-[16px] h-12 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.7)]" />
          <div className="absolute inset-0 flex items-center justify-center text-[33px] font-semibold tracking-[-0.06em] text-white">
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}

function ControlButton({
  children,
  tone,
}: {
  children: ReactNode;
  tone: "rose" | "sky" | "emerald";
}) {
  const styles = {
    rose: "border-rose-300/[0.35] bg-rose-400/[0.06] hover:bg-rose-400/[0.12]",
    sky: "border-sky-300/[0.35] bg-sky-400/[0.06] hover:bg-sky-400/[0.12]",
    emerald:
      "border-emerald-300/[0.35] bg-emerald-400/[0.06] hover:bg-emerald-400/[0.12]",
  };

  return (
    <button
      className={`rounded-[14px] border px-4 py-3 text-[13px] font-medium text-white/88 transition active:scale-[0.98] ${styles[tone]}`}
    >
      {children}
    </button>
  );
}

function StatIcon({ name }: { name: string }) {
  return (
    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-sky-200/12 bg-sky-300/6 text-sky-100 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)]">
      <Icon name={name} />
    </div>
  );
}

function MetricBlock({
  label,
  value,
  icon,
  className = "",
}: {
  label: string;
  value: string;
  icon: string;
  className?: string;
}) {
  return (
    <div
      className={`group relative min-h-[96px] overflow-hidden rounded-[26px] border border-white/[0.075] bg-[linear-gradient(180deg,rgba(15,31,56,0.72),rgba(5,12,24,0.74))] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_22px_70px_rgba(0,0,0,0.38)] backdrop-blur-2xl transition hover:border-sky-200/18 hover:bg-[linear-gradient(180deg,rgba(18,38,68,0.78),rgba(5,12,24,0.8))] ${className}`}
    >
      <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/30 to-transparent" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-sky-300/5 blur-2xl transition group-hover:bg-sky-300/10" />

      <div className="relative flex items-center gap-4">
        <StatIcon name={icon} />

        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/34">
            {label}
          </div>
          <div className="mt-1 text-[21px] font-semibold tracking-[-0.035em] text-white">
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}

function PanelCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] border border-white/[0.075] bg-[linear-gradient(180deg,rgba(12,25,46,0.72),rgba(5,11,22,0.76))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.045),0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl ${className}`}
    >
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/25 to-transparent" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-sky-400/6 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  );
}

export default function DashboardPage() {
  const snapshot = useTelemetrySnapshot();
  const telemetry = snapshot.telemetry;
  const timeParts = formatTimeParts(telemetry.timestamp);
  const signalBars = getSignalBars(telemetry.signalDbm);
  const i2cDevices = telemetry.i2cDevices.length
    ? telemetry.i2cDevices
    : ["0x40", "0x48", "0x68"];

  const leftStats = [
    { label: "ALTITUDE", value: `${telemetry.altitudeKm.toFixed(1)} km`, icon: "mountain" },
    { label: "HEADING", value: `${telemetry.headingDeg.toFixed(1)}${DEG}`, icon: "compass" },
    { label: "VELOCITY", value: `${telemetry.velocityKms.toFixed(2)} km/s`, icon: "speed" },
    { label: "ORBIT", value: telemetry.orbit, icon: "orbit" },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040913] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(36,92,178,0.26),transparent_25%),radial-gradient(circle_at_50%_42%,rgba(12,53,110,0.35),transparent_35%),radial-gradient(circle_at_15%_12%,rgba(112,163,255,0.14),transparent_14%),radial-gradient(circle_at_86%_24%,rgba(112,163,255,0.14),transparent_14%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_8%,transparent_92%,rgba(255,255,255,0.03))]" />
      <div className="absolute inset-0 opacity-45" style={{ backgroundImage: "radial-gradient(circle at 14% 22%, rgba(255,255,255,0.9) 0 1px, transparent 1.4px), radial-gradient(circle at 32% 74%, rgba(255,255,255,0.72) 0 1px, transparent 1.4px), radial-gradient(circle at 49% 19%, rgba(255,255,255,0.58) 0 1px, transparent 1.4px), radial-gradient(circle at 63% 63%, rgba(255,255,255,0.68) 0 1px, transparent 1.4px), radial-gradient(circle at 82% 41%, rgba(255,255,255,0.82) 0 1px, transparent 1.4px), radial-gradient(circle at 91% 17%, rgba(255,255,255,0.72) 0 1px, transparent 1.4px)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,transparent_38%,rgba(3,8,18,0.66)_100%)]" />

      <aside className="fixed left-0 top-0 z-40 flex h-screen w-20 flex-col items-center justify-between border-r border-white/[0.08] bg-[rgba(4,10,22,0.72)] px-3 py-5 shadow-[18px_0_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:w-24">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-sky-200/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.035),transparent_18%)]" />

        <button className="relative flex h-14 w-14 items-center justify-center rounded-[20px] border border-white/[0.1] bg-[linear-gradient(180deg,rgba(18,35,64,0.95),rgba(5,12,24,0.95))] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_45px_rgba(0,0,0,0.45)] transition hover:scale-[1.03] active:scale-[0.97]">
          <div className="absolute inset-0 rounded-[20px] bg-[radial-gradient(circle_at_50%_0%,rgba(125,211,252,0.2),transparent_55%)]" />
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rotate-45 rounded-[9px] border-[3px] border-sky-300/90 shadow-[0_0_22px_rgba(125,211,252,0.55)]" />
            <div className="absolute inset-[7px] rotate-45 rounded-[4px] border-[2px] border-white/55" />
            <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_rgba(255,255,255,0.9)]" />
          </div>
        </button>

        <nav className="relative flex flex-1 flex-col items-center justify-center gap-4 text-white/45">
          {[
            ["home", true, "Overview"],
            ["dish", false, "Antenna"],
            ["pulse", false, "Telemetry"],
            ["list", false, "Logs"],
            ["settings", false, "Systems"],
          ].map(([name, active, label]) => (
            <button
              key={name as string}
              aria-label={label as string}
              title={label as string}
              className={`group relative flex h-13 w-13 items-center justify-center rounded-[18px] border transition-all duration-300 hover:scale-[1.05] active:scale-[0.96] ${
                active
                  ? "border-sky-300/35 bg-sky-300/[0.12] text-sky-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_28px_rgba(56,189,248,0.25)]"
                  : "border-white/[0.045] bg-white/[0.025] text-white/42 hover:border-white/[0.1] hover:bg-white/[0.055] hover:text-white/80"
              }`}
            >
              {active && (
                <>
                  <span className="absolute -left-[18px] h-8 w-1 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.9)] lg:-left-[22px]" />
                  <span className="absolute inset-0 rounded-[18px] bg-[radial-gradient(circle_at_50%_0%,rgba(125,211,252,0.18),transparent_65%)]" />
                </>
              )}

              <span className="relative">
                <Icon name={name as string} />
              </span>

              <span className="pointer-events-none absolute left-[calc(100%+14px)] z-50 rounded-xl border border-white/[0.08] bg-black/70 px-3 py-2 text-xs font-medium text-white/80 opacity-0 shadow-2xl shadow-black/40 backdrop-blur-xl transition group-hover:translate-x-1 group-hover:opacity-100">
                {label as string}
              </span>
            </button>
          ))}
        </nav>

        <div className="relative flex flex-col items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-emerald-300/[0.16] bg-emerald-400/[0.06]">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(74,222,128,0.9)]" />
          </div>

          <button className="flex h-13 w-13 items-center justify-center rounded-[18px] border border-white/[0.07] bg-white/[0.025] text-white/50 transition hover:scale-[1.05] hover:border-white/[0.12] hover:bg-white/[0.06] hover:text-white active:scale-[0.96]">
            <Icon name="help" />
          </button>
        </div>
      </aside>

      <main className="relative z-10 mx-auto flex min-h-screen max-w-[1720px] flex-col gap-6 px-4 pb-8 pl-24 pr-4 pt-6 lg:px-7 lg:pl-28 ">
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
              ["display", `Source: ${snapshot.status.source.toUpperCase()}`],
              ["refresh", snapshot.status.isStale ? "Fallback Refresh" : "Live Refresh"],
            ].map(([icon, text]) => (
              <div key={text as string} className="flex items-center gap-3 rounded-full border border-sky-200/12 bg-[rgba(8,16,30,0.7)] px-5 py-3 text-white/86 shadow-[0_10px_35px_rgba(0,0,0,0.32)] backdrop-blur-xl">
                <span className="text-sky-100/85">
                  <Icon name={icon as string} />
                </span>
                <span>{text as string}</span>
                <span className={`h-2.5 w-2.5 rounded-full ${snapshot.status.isStale ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.85)]" : "bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.85)]"}`} />
              </div>
            ))}
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[320px_minmax(0,1fr)_330px] xl:items-start">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:pt-14 2xl:pt-20">
            {leftStats.map((stat) => (
              <MetricBlock key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} />
            ))}

            <PanelCard className="sm:col-span-2 xl:col-span-1">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/38">
                <span className={`h-2 w-2 rounded-full ${snapshot.status.isStale ? "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]" : "bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.8)]"}`} />
                {snapshot.status.isStale ? "Fallback Telemetry" : "System Nominal"}
              </div>

              <div className="mt-7 text-[13px] uppercase tracking-[0.22em] text-white/38">UTC</div>

              <div className="mt-1 text-[34px] font-semibold tracking-[-0.06em] text-white">
                {timeParts.time}
              </div>

              <div className="mt-1 text-[13px] text-white/42">{timeParts.date}</div>
            </PanelCard>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden rounded-[36px] border border-white/[0.06] bg-[radial-gradient(circle_at_top,rgba(18,41,73,0.28),transparent_42%)] p-0 shadow-[0_34px_110px_rgba(0,0,0,0.5)] xl:mt-14 xl:min-h-[520px] 2xl:mt-20">
            <div className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-sky-200/25 to-transparent" />
            <SatelliteTrackingGlobe stationName="Tirana Ground Station" stationLat={41.3275} stationLng={19.8187} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 xl:pt-14 2xl:pt-20">
            <PanelCard className="min-h-[150px] sm:col-span-2 xl:col-span-1">
              <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/38">
                <Icon name="signal" />
                Signal Strength
              </div>

              <div className="flex items-end gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-200/10 bg-sky-300/[0.06] text-sky-100">
                  <Icon name="signal" />
                </div>

                <div>
                  <div className="text-[34px] font-semibold tracking-[-0.055em] text-white">
                    {telemetry.signalDbm} dBm
                  </div>
                  <div className="mt-1 text-[13px] text-emerald-300/80">{getSignalLabel(telemetry.signalDbm)}</div>
                </div>

                <div className="ml-auto flex items-end gap-1.5">
                  {[14, 26, 38, 52, 66, 80].map((height, index) => (
                    <span
                      key={height}
                      className={`w-1.5 rounded-full ${
                        index < signalBars
                          ? "bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.7)]"
                          : "bg-sky-900"
                      }`}
                      style={{ height }}
                    />
                  ))}
                </div>
              </div>
            </PanelCard>

            <PanelCard className="min-h-[150px] sm:col-span-2 xl:col-span-1">
              <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/38">
                <Icon name="battery" />
                Battery Voltage
              </div>

              <div className="flex items-end gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-200/10 bg-emerald-300/[0.06] text-emerald-100">
                  <Icon name="battery" />
                </div>

                <div>
                  <div className="text-[34px] font-semibold tracking-[-0.055em] text-white">
                    {telemetry.batteryVoltage.toFixed(2)} V
                  </div>
                  <div className="mt-1 text-[13px] text-white/38">{telemetry.batteryCurrentMa} mA load</div>
                </div>

                <div className="ml-auto flex gap-1.5">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span
                      key={index}
                      className={`h-7 w-1.5 rounded-full ${index < Math.max(1, Math.min(6, Math.round((telemetry.batteryVoltage - 7.3) * 8))) ? "bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.75)]" : "bg-emerald-950"}`}
                    />
                  ))}
                </div>
              </div>
            </PanelCard>

            <PanelCard className="min-h-[150px] sm:col-span-2 xl:col-span-1">
              <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/38">
                <Icon name="thermo" />
                System Temp
              </div>

              <div className="flex items-end gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-200/10 bg-sky-300/[0.06] text-sky-100">
                  <Icon name="thermo" />
                </div>

                <div>
                  <div className="text-[34px] font-semibold tracking-[-0.055em] text-white">
                    {telemetry.temperatureC.toFixed(2)} {DEG}C
                  </div>
                  <div className="mt-1 text-[13px] text-white/38">{getTempLabel(telemetry.temperatureC)} thermal state</div>
                </div>

                <div className="ml-auto h-0.5 w-16 rounded-full bg-sky-300/80 shadow-[0_0_14px_rgba(125,211,252,0.75)]" />
              </div>
            </PanelCard>
          </div>
        </section>

        <section className="mt-5 grid gap-5 xl:grid-cols-12">
          <MissionPanel className="min-h-[250px] xl:col-span-5">
            <PanelTitle number="1" title="Subsystem Status" />

            <div className="grid gap-3 sm:grid-cols-2">
              {subsystemRows.map((row) => (
                <StatusRow key={row.name} name={row.name} status={row.status} tone={row.tone} />
              ))}
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-[18px] border border-white/[0.06] bg-black/[0.18] p-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/32">Online</div>
                <div className="mt-2 text-[28px] font-semibold tracking-[-0.06em] text-white">3</div>
              </div>

              <div className="rounded-[18px] border border-white/[0.06] bg-black/[0.18] p-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/32">Offline</div>
                <div className="mt-2 text-[28px] font-semibold tracking-[-0.06em] text-red-300">1</div>
              </div>

              <div className="rounded-[18px] border border-white/[0.06] bg-black/[0.18] p-4">
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/32">Health</div>
                <div className="mt-2 text-[28px] font-semibold tracking-[-0.06em] text-emerald-300">86%</div>
              </div>
            </div>
          </MissionPanel>

          <MissionPanel className="min-h-[250px] xl:col-span-3">
            <PanelTitle number="2" title="I2C Bus" icon="chip" />

            <div className="grid gap-3">
              {i2cDevices.map((addr, index) => (
                <div
                  key={addr}
                  className="flex items-center justify-between rounded-[18px] border border-white/[0.06] bg-white/[0.035] px-4 py-4"
                >
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.22em] text-white/30">Device {index + 1}</div>
                    <div className="mt-1 text-[22px] font-semibold tracking-[-0.04em] text-white">{addr}</div>
                  </div>

                  <span className="h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.8)]" />
                </div>
              ))}
            </div>
          </MissionPanel>

          <MissionPanel className="min-h-[250px] xl:col-span-4">
            <PanelTitle number="3" title="Temperature" icon="thermo" />

            <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr]">
              <div className="rounded-[22px] border border-white/[0.06] bg-black/[0.18] p-5">
                <div className="text-[11px] uppercase tracking-[0.22em] text-white/32">LM75A</div>

                <div className="mt-3 text-[52px] font-semibold tracking-[-0.075em] text-sky-300">
                  {telemetry.temperatureC.toFixed(2)}
                  <span className="ml-1 align-top text-[20px] tracking-normal text-white/58">{DEG}C</span>
                </div>

                <div className="mt-3 inline-flex items-center rounded-full border border-emerald-300/[0.18] bg-emerald-400/[0.08] px-3 py-1 text-[13px] text-emerald-300">
                  <span className="mr-2 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.85)]" />
                  {getTempLabel(telemetry.temperatureC)}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[22px] border border-white/[0.06] bg-black/[0.18] p-5">
                <div className="flex items-center justify-between text-[12px] text-white/38">
                  <span>Thermal trend</span>
                  <span>last 60s</span>
                </div>

                <svg viewBox="0 0 280 90" className="mt-4 h-24 w-full">
                  <path
                    d="M6 62C25 62 29 32 48 32S75 70 96 70s30-45 52-45 27 38 51 38 33-27 54-27 30 31 47 31"
                    fill="none"
                    stroke="rgba(125,211,252,0.92)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6 62C25 62 29 32 48 32S75 70 96 70s30-45 52-45 27 38 51 38 33-27 54-27 30 31 47 31"
                    fill="none"
                    stroke="rgba(125,211,252,0.18)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <circle cx="251" cy="38" r="5" fill="rgba(255,255,255,0.95)" />
                </svg>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
                  <div className="h-full w-[42%] rounded-full bg-sky-300 shadow-[0_0_14px_rgba(125,211,252,0.8)]" />
                </div>
              </div>
            </div>
          </MissionPanel>

          <MissionPanel className="min-h-[280px] xl:col-span-4">
            <PanelTitle number="4" title="MPU Motion" icon="settings" />

            <div className="grid gap-5 sm:grid-cols-[1fr_0.9fr]">
              <div className="space-y-3">
                <MotionRow label="Accel X" value={formatIntegerValue(telemetry.accel.x)} tone="blue" />
                <MotionRow label="Accel Y" value={formatIntegerValue(telemetry.accel.y)} tone="blue" />
                <MotionRow label="Accel Z" value={formatIntegerValue(telemetry.accel.z)} tone="blue" />
                <MotionRow label="Gyro X" value={formatIntegerValue(telemetry.gyro.x)} tone="orange" />
                <MotionRow label="Gyro Y" value={formatIntegerValue(telemetry.gyro.y)} tone="orange" />
                <MotionRow label="Gyro Z" value={formatIntegerValue(telemetry.gyro.z)} tone="orange" />
              </div>

              <div className="relative flex items-center justify-center rounded-[22px] border border-white/[0.06] bg-[radial-gradient(circle_at_center,rgba(125,211,252,0.08),rgba(0,0,0,0.16)_62%)]">
                <div className="absolute h-28 w-28 rounded-full border border-white/[0.07]" />
                <div className="absolute h-20 w-20 rounded-full border border-sky-200/[0.12]" />
                <div className="h-12 w-12 rotate-45 rounded-[14px] border border-sky-200/[0.28] bg-sky-300/[0.08] shadow-[0_0_28px_rgba(125,211,252,0.18)]" />
              </div>
            </div>
          </MissionPanel>

          <MissionPanel className="min-h-[280px] xl:col-span-8">
            <PanelTitle number="5" title="Solar Panel Control" icon="settings" />

            <div className="grid gap-5 lg:grid-cols-[1fr_1fr_0.85fr]">
              <ServoDial label="Servo 1" value={`${telemetry.servoAngles.servo1}${DEG}`} />
              <ServoDial label="Servo 2" value={`${telemetry.servoAngles.servo2}${DEG}`} />

              <div className="flex flex-col justify-between rounded-[22px] border border-white/[0.06] bg-black/[0.18] p-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/34">Deployment Mode</div>
                  <div className="mt-3 text-[28px] font-semibold tracking-[-0.055em] text-white">Manual</div>
                  <p className="mt-2 text-[14px] leading-6 text-white/42">
                    Control both solar panel servos from the mission dashboard.
                  </p>
                </div>

                <div className="mt-6 grid gap-2">
                  <ControlButton tone="rose">Close Panels</ControlButton>
                  <ControlButton tone="sky">Half Open</ControlButton>
                  <ControlButton tone="emerald">Full Open</ControlButton>
                </div>
              </div>
            </div>
          </MissionPanel>
        </section>
      </main>
    </div>
  );
}
