import { NextRequest } from "next/server";

type CommandStore = {
  servo1: number;
  servo2: number;
};

declare global {
  var __cubesatCommandStore: CommandStore | undefined;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function getStore() {
  if (!globalThis.__cubesatCommandStore) {
    globalThis.__cubesatCommandStore = {
      servo1: 90,
      servo2: 90,
    };
  }

  return globalThis.__cubesatCommandStore;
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
  return json(getStore());
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const store = getStore();

  if (typeof body.servo1 === "number") {
    store.servo1 = Math.max(0, Math.min(180, body.servo1));
  }

  if (typeof body.servo2 === "number") {
    store.servo2 = Math.max(0, Math.min(180, body.servo2));
  }

  return json(store);
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}