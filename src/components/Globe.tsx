"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Radio, Satellite } from "lucide-react";

const Globe = dynamic(() => import("react-globe.gl"), {
  ssr: false,
}) as ComponentType<Record<string, unknown>>;

const DEG = "\u00B0";
const ORBIT_CONFIG = {
  inclinationDeg: 51.6,
  raanDeg: -24,
  altitude: 0.18,
  satellitePhaseDeg: 63,
} as const;

type SatelliteTrackingGlobeProps = {
  stationName?: string;
  stationLat?: number;
  stationLng?: number;
};

type OrbitPoint = {
  lat: number;
  lng: number;
  altitude: number;
};

type PathDatum = {
  type: "orbit" | "beam";
  name?: string;
  points: OrbitPoint[];
};

type GroundStationDatum = {
  name: string;
  lat: number;
  lng: number;
  altitude: number;
  size: number;
  color: string;
};

type StationLabelDatum = {
  lat: number;
  lng: number;
  text: string;
};

type SatelliteDotDatum = {
  name: string;
  lat: number;
  lng: number;
  altitude: number;
};

type GlobeHandle = {
  controls: () => {
    autoRotate: boolean;
    enableDamping: boolean;
    dampingFactor: number;
    minDistance: number;
    maxDistance: number;
  };
  pointOfView: (
    view: { lat: number; lng: number; altitude: number },
    durationMs?: number
  ) => void;
};

function degToRad(deg: number) {
  return (deg * Math.PI) / 180;
}

function radToDeg(rad: number) {
  return (rad * 180) / Math.PI;
}

function normalizeLng(lng: number) {
  return ((((lng + 180) % 360) + 360) % 360) - 180;
}

function getOrbitPoint({
  phaseDeg,
  inclinationDeg,
  raanDeg,
  altitude,
}: {
  phaseDeg: number;
  inclinationDeg: number;
  raanDeg: number;
  altitude: number;
}): OrbitPoint {
  const u = degToRad(phaseDeg);
  const inclination = degToRad(inclinationDeg);
  const raan = degToRad(raanDeg);

  const lat = Math.asin(Math.sin(inclination) * Math.sin(u));
  const lng = raan + Math.atan2(Math.cos(inclination) * Math.sin(u), Math.cos(u));

  return {
    lat: radToDeg(lat),
    lng: normalizeLng(radToDeg(lng)),
    altitude,
  };
}

export default function SatelliteTrackingGlobe({
  stationName = "Tirana Ground Station",
  stationLat = 41.3275,
  stationLng = 19.8187,
}: SatelliteTrackingGlobeProps) {
  const globeRef = useRef<GlobeHandle | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [size, setSize] = useState({
    width: 900,
    height: 620,
  });

  const satellite = useMemo(
    () =>
      getOrbitPoint({
        phaseDeg: ORBIT_CONFIG.satellitePhaseDeg,
        inclinationDeg: ORBIT_CONFIG.inclinationDeg,
        raanDeg: ORBIT_CONFIG.raanDeg,
        altitude: ORBIT_CONFIG.altitude,
      }),
    []
  );

  const orbitalPath = useMemo<PathDatum[]>(() => {
    const points: OrbitPoint[] = [];

    for (let phase = 0; phase <= 360; phase += 2) {
      points.push(
        getOrbitPoint({
          phaseDeg: phase,
          inclinationDeg: ORBIT_CONFIG.inclinationDeg,
          raanDeg: ORBIT_CONFIG.raanDeg,
          altitude: ORBIT_CONFIG.altitude,
        })
      );
    }

    return [
      {
        type: "orbit",
        name: "SAT-01 orbital path",
        points,
      },
    ];
  }, []);

  const groundStation = useMemo<GroundStationDatum[]>(
    () => [
      {
        name: stationName,
        lat: stationLat,
        lng: stationLng,
        altitude: 0.01,
        size: 0.36,
        color: "rgba(125, 211, 252, 0.95)",
      },
    ],
    [stationName, stationLat, stationLng]
  );

  const satelliteDot = useMemo<SatelliteDotDatum[]>(
    () => [
      {
        name: "SAT-01",
        lat: satellite.lat,
        lng: satellite.lng,
        altitude: satellite.altitude,
      },
    ],
    [satellite]
  );

  const beamPath = useMemo<PathDatum[]>(() => {
    const lngDelta = ((((satellite.lng - stationLng) + 540) % 360) - 180);
    const midLng = normalizeLng(stationLng + lngDelta / 2);
    const midLat = (stationLat + satellite.lat) / 2;

    return [
      {
        type: "beam",
        points: [
          {
            lat: stationLat,
            lng: stationLng,
            altitude: 0.012,
          },
          {
            lat: midLat,
            lng: midLng,
            altitude: 0.09,
          },
          {
            lat: satellite.lat,
            lng: satellite.lng,
            altitude: satellite.altitude,
          },
        ],
      },
    ];
  }, [satellite, stationLat, stationLng]);

  const stationLabel = useMemo<StationLabelDatum[]>(
    () => [
      {
        lat: stationLat,
        lng: stationLng,
        text: stationName,
      },
    ],
    [stationLat, stationLng, stationName]
  );

  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) {
        return;
      }

      const rect = containerRef.current.getBoundingClientRect();

      setSize({
        width: rect.width,
        height: Math.max(540, Math.min(760, rect.width * 0.68)),
      });
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    if (!globeRef.current) {
      return;
    }

    const controls = globeRef.current.controls();
    controls.autoRotate = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 180;
    controls.maxDistance = 420;

    globeRef.current.pointOfView(
      {
        lat: stationLat + 14,
        lng: stationLng + 34,
        altitude: 2.15,
      },
      0
    );
  }, [stationLat, stationLng]);

  const distanceScore = useMemo(() => {
    const dLat = satellite.lat - stationLat;
    const dLng = satellite.lng - stationLng;
    const distance = Math.sqrt(dLat * dLat + dLng * dLng);

    return Math.max(8, Math.min(96, Math.round(100 - distance * 0.75)));
  }, [satellite, stationLat, stationLng]);

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#03050a] shadow-[0_24px_90px_rgba(0,0,0,0.65)]"
    >
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_34%),radial-gradient(circle_at_bottom,rgba(125,211,252,0.06),transparent_26%)]" />

      <div className="absolute left-4 right-4 top-4 z-20 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="rounded-2xl border border-white/[0.08] bg-black/45 px-4 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/45">
            <Satellite className="h-3.5 w-3.5" />
            Frozen orbital pass
          </div>

          <div className="mt-1 text-lg font-semibold tracking-tight text-white">
            SAT-01 Tracking View
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 md:flex">
          <HudBox label="Status" value="STATIC" />
          <HudBox label="Signal" value={`${distanceScore}%`} />
          <HudBox label="Orbit" value="LEO" />
          <HudBox label="Inclination" value={`${ORBIT_CONFIG.inclinationDeg}${DEG}`} />
        </div>
      </div>

      <div className="absolute bottom-4 left-4 z-20 w-[290px] rounded-2xl border border-white/[0.08] bg-black/45 p-4 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.25em] text-white/45">
              Satellite telemetry
            </div>

            <div className="mt-1 text-sm font-medium text-white">SAT-01 · Fixed position</div>
          </div>

          <div className="grid h-8 w-8 place-items-center rounded-full border border-cyan-300/25 bg-cyan-300/10">
            <Radio className="h-4 w-4 text-cyan-200" />
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <TelemetryRow label="Satellite Lat" value={`${satellite.lat.toFixed(2)}${DEG}`} />
          <TelemetryRow label="Satellite Lng" value={`${satellite.lng.toFixed(2)}${DEG}`} />
          <TelemetryRow label="Visual Altitude" value="~540 km" />
          <TelemetryRow label="Ground Station" value={stationName} />
          <TelemetryRow
            label="Station Coords"
            value={`${stationLat.toFixed(2)}${DEG}, ${stationLng.toFixed(2)}${DEG}`}
          />
        </div>
      </div>

      <Globe
        ref={globeRef}
        width={size.width}
        height={size.height}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        atmosphereColor="#7dd3fc"
        atmosphereAltitude={0.13}
        showGraticules={false}
        pathsData={[...orbitalPath, ...beamPath]}
        pathPoints={(datum) => (datum as PathDatum).points}
        pathPointLat={(point) => (point as OrbitPoint).lat}
        pathPointLng={(point) => (point as OrbitPoint).lng}
        pathPointAlt={(point) => (point as OrbitPoint).altitude}
        pathColor={(datum) =>
          (datum as PathDatum).type === "beam"
            ? "rgba(180, 220, 255, 0.95)"
            : "rgba(255,255,255,0.5)"
        }
        pathStroke={(datum) => ((datum as PathDatum).type === "beam" ? 0.38 : 1.05)}
        pathDashLength={(datum) => ((datum as PathDatum).type === "beam" ? 0 : 0.045)}
        pathDashGap={(datum) => ((datum as PathDatum).type === "beam" ? 0 : 0.018)}
        pathDashAnimateTime={0}
        pointsData={groundStation}
        pointLat={(datum) => (datum as GroundStationDatum).lat}
        pointLng={(datum) => (datum as GroundStationDatum).lng}
        pointAltitude={(datum) => (datum as GroundStationDatum).altitude}
        pointRadius={(datum) => (datum as GroundStationDatum).size}
        pointColor={(datum) => (datum as GroundStationDatum).color}
        pointResolution={20}
        labelsData={stationLabel}
        labelLat={(datum) => (datum as StationLabelDatum).lat}
        labelLng={(datum) => (datum as StationLabelDatum).lng}
        labelText={(datum) => (datum as StationLabelDatum).text}
        labelAltitude={0.035}
        labelSize={0.85}
        labelDotRadius={0}
        labelColor={() => "rgba(255,255,255,0.82)"}
        htmlElementsData={satelliteDot}
        htmlLat={(datum) => (datum as SatelliteDotDatum).lat}
        htmlLng={(datum) => (datum as SatelliteDotDatum).lng}
        htmlAltitude={(datum) => (datum as SatelliteDotDatum).altitude}
        htmlElement={() => {
          const el = document.createElement("div");
          el.innerHTML = `
            <div class="satellite-fixed-dot">
              <div class="satellite-fixed-core"></div>
            </div>
          `;
          return el;
        }}
      />

      <style jsx global>{`
        .satellite-fixed-dot {
          width: 18px;
          height: 18px;
          display: grid;
          place-items: center;
          border-radius: 9999px;
          background: rgba(125, 211, 252, 0.08);
          border: 1px solid rgba(125, 211, 252, 0.45);
          box-shadow:
            0 0 20px rgba(125, 211, 252, 0.75),
            0 0 38px rgba(255, 255, 255, 0.35);
        }

        .satellite-fixed-core {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: white;
          box-shadow:
            0 0 10px rgba(255, 255, 255, 0.95),
            0 0 18px rgba(125, 211, 252, 0.8);
        }
      `}</style>
    </div>
  );
}

function HudBox({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-black/45 px-3 py-2 backdrop-blur-xl">
      <div className="text-[10px] uppercase tracking-[0.22em] text-white/40">{label}</div>
      <div className="mt-1 text-sm font-medium text-white">{value}</div>
    </div>
  );
}

function TelemetryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 text-white/80 last:border-b-0 last:pb-0">
      <span className="text-white/42">{label}</span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}
