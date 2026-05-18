import { NextRequest } from "next/server";

import {
  buildTelemetryResponse,
  mergeTelemetry,
  sanitizeTelemetryInput,
  type TelemetryPayload,
} from "@/lib/telemetry";

type TelemetryStore = {
  latest?: Partial<TelemetryPayload>;
  updatedAt?: number;
  velocityMps?: number;
  velocityUpdatedAt?: number;
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

declare global {
  var __cubesatTelemetryStore: TelemetryStore | undefined;
}

function getStore() {
  if (!globalThis.__cubesatTelemetryStore) {
    globalThis.__cubesatTelemetryStore = {};
  }

  return globalThis.__cubesatTelemetryStore;
}

function json(data: unknown, init?: ResponseInit) {
  return Response.json(data, {
    ...init,
    headers: {
      ...corsHeaders,
      ...(init?.headers ?? {}),
    },
  });
}

export const runtime = "nodejs";

export async function GET() {
  const store = getStore();
  return json(buildTelemetryResponse(store.latest, store.updatedAt));
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return json(
      {
        error: "Invalid JSON body.",
      },
      { status: 400 }
    );
  }

  const incoming = sanitizeTelemetryInput(body);

  if (!Object.keys(incoming).length) {
    return json(
      {
        error: "No supported telemetry fields were provided.",
      },
      { status: 400 }
    );
  }

  const store = getStore();
  const merged = mergeTelemetry(
    buildTelemetryResponse(store.latest, store.updatedAt).telemetry,
    incoming
  );

  // If the device doesn't provide velocity, estimate it from MPU accel.
  // Note: This is a rough dead-reckoning estimate and will drift.
  if (
    typeof incoming.velocityKms !== "number" &&
    typeof incoming.accel?.x === "number" &&
    typeof incoming.accel?.y === "number" &&
    typeof incoming.accel?.z === "number"
  ) {
    const nowMs = Date.now();

    const lastMs = store.velocityUpdatedAt;
    const dt = typeof lastMs === "number" ? Math.max(0, (nowMs - lastMs) / 1000) : 0;

    // MPU6050 default sensitivity (±2g): 16384 LSB/g
    const lsbPerG = 16384;
    const g0 = 9.80665;

    const axG = incoming.accel.x / lsbPerG;
    const ayG = incoming.accel.y / lsbPerG;
    const azG = incoming.accel.z / lsbPerG;

    const accelMagG = Math.sqrt(axG * axG + ayG * ayG + azG * azG);
    // crude "linear" component: how far from 1g we are
    const linearG = Math.abs(accelMagG - 1);
    const linearMps2 = linearG * g0;

    const previousV = typeof store.velocityMps === "number" ? store.velocityMps : 0;
    const safeDt = Math.min(dt, 0.25);

    // integrate and apply strong damping to limit drift
    let v = previousV + linearMps2 * safeDt;
    const dampingPerSecond = 2.2;
    v = v * Math.exp(-dampingPerSecond * safeDt);

    // clamp to something sane for a lab rig
    v = Math.max(0, Math.min(25, v));

    store.velocityMps = v;
    store.velocityUpdatedAt = nowMs;

    merged.velocityKms = v / 1000;
  }

  store.latest = merged;
  store.updatedAt = Date.now();

  return json(buildTelemetryResponse(store.latest, store.updatedAt), { status: 202 });
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}
