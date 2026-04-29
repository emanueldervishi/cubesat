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
