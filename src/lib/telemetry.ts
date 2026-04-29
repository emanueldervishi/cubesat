export type AxisReading = {
  x: number;
  y: number;
  z: number;
};

export type ServoAngles = {
  servo1: number;
  servo2: number;
};

export type GpsReading = {
  lat: number;
  lng: number;
  fix: boolean;
  satellites: number;
};

export type TelemetryPayload = {
  timestamp: string;
  altitudeKm: number;
  headingDeg: number;
  velocityKms: number;
  orbit: "LEO" | "MEO" | "GEO";
  signalDbm: number;
  batteryVoltage: number;
  batteryCurrentMa: number;
  busVoltage: number;
  powerWatts: number;
  temperatureC: number;
  accel: AxisReading;
  gyro: AxisReading;
  servoAngles: ServoAngles;
  gps: GpsReading;
  i2cDevices: string[];
};

export type TelemetryInput = Partial<{
  timestamp: string | number | Date;
  altitudeKm: number;
  headingDeg: number;
  velocityKms: number;
  orbit: string;
  signalDbm: number;
  batteryVoltage: number;
  batteryCurrentMa: number;
  busVoltage: number;
  powerWatts: number;
  temperatureC: number;
  accel: Partial<AxisReading>;
  gyro: Partial<AxisReading>;
  servoAngles: Partial<ServoAngles>;
  gps: Partial<GpsReading>;
  i2cDevices: unknown;
}>;

export type TelemetryResponse = {
  telemetry: TelemetryPayload;
  status: {
    source: "fallback" | "mixed" | "esp";
    lastUpdate: string | null;
    isStale: boolean;
    ageMs: number | null;
  };
};

const DEFAULT_I2C_DEVICES = ["0x40", "0x48", "0x68"];
export const TELEMETRY_STALE_AFTER_MS = 20_000;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function asNumber(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function parseTimestamp(value: TelemetryInput["timestamp"]) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString();
  }

  if (typeof value === "number") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  }

  if (typeof value === "string") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  }

  return undefined;
}

function wave(seed: number, amplitude: number, phase: number, offset = 0) {
  return Math.sin(seed + phase) * amplitude + offset;
}

export function createFallbackTelemetry(now = new Date()): TelemetryPayload {
  const seconds = now.getTime() / 1000;

  const altitudeKm = 511.8 + wave(seconds / 75, 2.8, 0.2);
  const headingDeg = (seconds * 2.6 + 128.7) % 360;
  const velocityKms = 7.64 + wave(seconds / 38, 0.05, 1.4);
  const signalDbm = Math.round(-68 + wave(seconds / 11, 4.5, 0.9));
  const batteryVoltage = 7.84 + wave(seconds / 29, 0.08, 0.3);
  const batteryCurrentMa = 418 + wave(seconds / 10, 54, 2.1);
  const busVoltage = 4.98 + wave(seconds / 33, 0.07, 0.6);
  const powerWatts = (batteryVoltage * batteryCurrentMa) / 1000;
  const temperatureC = 26.7 + wave(seconds / 21, 1.1, 1.7);
  const servo1 = clamp(12 + wave(seconds / 16, 9, 0.1), 0, 180);
  const servo2 = clamp(9 + wave(seconds / 18, 7, 1.3), 0, 180);

  return {
    timestamp: now.toISOString(),
    altitudeKm: Number(altitudeKm.toFixed(1)),
    headingDeg: Number(headingDeg.toFixed(1)),
    velocityKms: Number(velocityKms.toFixed(2)),
    orbit: "LEO",
    signalDbm,
    batteryVoltage: Number(batteryVoltage.toFixed(2)),
    batteryCurrentMa: Math.round(batteryCurrentMa),
    busVoltage: Number(busVoltage.toFixed(2)),
    powerWatts: Number(powerWatts.toFixed(2)),
    temperatureC: Number(temperatureC.toFixed(2)),
    accel: {
      x: Math.round(wave(seconds / 7, 180, 0.7) - 110),
      y: Math.round(wave(seconds / 9, 260, 1.4) + 2860),
      z: Math.round(wave(seconds / 8, 210, 2.4) + 19040),
    },
    gyro: {
      x: Math.round(wave(seconds / 8, 70, 1.8) - 1110),
      y: Math.round(wave(seconds / 7, 44, 0.4) + 350),
      z: Math.round(wave(seconds / 9, 38, 2.8) - 250),
    },
    servoAngles: {
      servo1: Math.round(servo1),
      servo2: Math.round(servo2),
    },
    gps: {
      lat: 41.3275,
      lng: 19.8187,
      fix: true,
      satellites: 8,
    },
    i2cDevices: DEFAULT_I2C_DEVICES,
  };
}

export function sanitizeTelemetryInput(input: unknown): Partial<TelemetryPayload> {
  if (!input || typeof input !== "object") {
    return {};
  }

  const payload = input as TelemetryInput;
  const timestamp = parseTimestamp(payload.timestamp);
  const orbit =
    payload.orbit === "LEO" || payload.orbit === "MEO" || payload.orbit === "GEO"
      ? payload.orbit
      : undefined;

  const i2cDevices = Array.isArray(payload.i2cDevices)
    ? payload.i2cDevices.filter((value): value is string => typeof value === "string")
    : undefined;

  return {
    ...(timestamp ? { timestamp } : {}),
    ...(asNumber(payload.altitudeKm) !== undefined
      ? { altitudeKm: payload.altitudeKm as number }
      : {}),
    ...(asNumber(payload.headingDeg) !== undefined
      ? { headingDeg: payload.headingDeg as number }
      : {}),
    ...(asNumber(payload.velocityKms) !== undefined
      ? { velocityKms: payload.velocityKms as number }
      : {}),
    ...(orbit ? { orbit } : {}),
    ...(asNumber(payload.signalDbm) !== undefined
      ? { signalDbm: payload.signalDbm as number }
      : {}),
    ...(asNumber(payload.batteryVoltage) !== undefined
      ? { batteryVoltage: payload.batteryVoltage as number }
      : {}),
    ...(asNumber(payload.batteryCurrentMa) !== undefined
      ? { batteryCurrentMa: payload.batteryCurrentMa as number }
      : {}),
    ...(asNumber(payload.busVoltage) !== undefined
      ? { busVoltage: payload.busVoltage as number }
      : {}),
    ...(asNumber(payload.powerWatts) !== undefined
      ? { powerWatts: payload.powerWatts as number }
      : {}),
    ...(asNumber(payload.temperatureC) !== undefined
      ? { temperatureC: payload.temperatureC as number }
      : {}),
    ...(payload.accel && typeof payload.accel === "object"
      ? {
          accel: {
            ...(asNumber(payload.accel.x) !== undefined ? { x: payload.accel.x as number } : {}),
            ...(asNumber(payload.accel.y) !== undefined ? { y: payload.accel.y as number } : {}),
            ...(asNumber(payload.accel.z) !== undefined ? { z: payload.accel.z as number } : {}),
          },
        }
      : {}),
    ...(payload.gyro && typeof payload.gyro === "object"
      ? {
          gyro: {
            ...(asNumber(payload.gyro.x) !== undefined ? { x: payload.gyro.x as number } : {}),
            ...(asNumber(payload.gyro.y) !== undefined ? { y: payload.gyro.y as number } : {}),
            ...(asNumber(payload.gyro.z) !== undefined ? { z: payload.gyro.z as number } : {}),
          },
        }
      : {}),
    ...(payload.servoAngles && typeof payload.servoAngles === "object"
      ? {
          servoAngles: {
            ...(asNumber(payload.servoAngles.servo1) !== undefined
              ? { servo1: payload.servoAngles.servo1 as number }
              : {}),
            ...(asNumber(payload.servoAngles.servo2) !== undefined
              ? { servo2: payload.servoAngles.servo2 as number }
              : {}),
          },
        }
      : {}),
    ...(payload.gps && typeof payload.gps === "object"
      ? {
          gps: {
            ...(asNumber(payload.gps.lat) !== undefined ? { lat: payload.gps.lat as number } : {}),
            ...(asNumber(payload.gps.lng) !== undefined ? { lng: payload.gps.lng as number } : {}),
            ...(typeof payload.gps.fix === "boolean" ? { fix: payload.gps.fix } : {}),
            ...(asNumber(payload.gps.satellites) !== undefined
              ? { satellites: payload.gps.satellites as number }
              : {}),
          },
        }
      : {}),
    ...(i2cDevices ? { i2cDevices } : {}),
  };
}

export function mergeTelemetry(
  fallback: TelemetryPayload,
  patch?: Partial<TelemetryPayload>
): TelemetryPayload {
  if (!patch) {
    return fallback;
  }

  return {
    ...fallback,
    ...patch,
    accel: {
      ...fallback.accel,
      ...patch.accel,
    },
    gyro: {
      ...fallback.gyro,
      ...patch.gyro,
    },
    servoAngles: {
      ...fallback.servoAngles,
      ...patch.servoAngles,
    },
    gps: {
      ...fallback.gps,
      ...patch.gps,
    },
    i2cDevices: patch.i2cDevices?.length ? patch.i2cDevices : fallback.i2cDevices,
  };
}

function getSource(
  patch: Partial<TelemetryPayload> | undefined,
  isStale: boolean
): TelemetryResponse["status"]["source"] {
  if (!patch || isStale) {
    return "fallback";
  }

  const completeFields = [
    patch.altitudeKm,
    patch.headingDeg,
    patch.velocityKms,
    patch.signalDbm,
    patch.batteryVoltage,
    patch.temperatureC,
    patch.accel?.x,
    patch.gyro?.x,
  ];

  return completeFields.every((value) => value !== undefined) ? "esp" : "mixed";
}

export function buildTelemetryResponse(
  latest?: Partial<TelemetryPayload>,
  updatedAt?: number,
  now = new Date()
): TelemetryResponse {
  const fallback = createFallbackTelemetry(now);
  const ageMs = typeof updatedAt === "number" ? Math.max(0, now.getTime() - updatedAt) : null;
  const isStale = ageMs === null ? true : ageMs > TELEMETRY_STALE_AFTER_MS;
  const merged = !latest || isStale ? fallback : mergeTelemetry(fallback, latest);

  return {
    telemetry: merged,
    status: {
      source: getSource(latest, isStale),
      lastUpdate: typeof updatedAt === "number" ? new Date(updatedAt).toISOString() : null,
      isStale,
      ageMs,
    },
  };
}
