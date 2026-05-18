import { NextRequest } from "next/server";
import type { Message } from "../route";

declare global {
  var __cubesatMessages: Message[] | undefined;
}

export async function GET(request: NextRequest) {
  const target = request.nextUrl.searchParams.get("target") ?? "ground";
  const messages = globalThis.__cubesatMessages ?? [];

  const message = messages.find(
    (m) => m.to === target && m.delivered === false
  );

  if (!message) {
    return Response.json({ message: null });
  }

  message.delivered = true;

  return Response.json(message);
}