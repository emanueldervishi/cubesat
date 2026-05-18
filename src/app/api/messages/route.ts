import { NextRequest } from "next/server";

export type Message = {
  id: string;
  from: string;
  to: string;
  via: string;
  text: string;
  createdAt: number;
  delivered: boolean;
};

declare global {
  var __cubesatMessages: Message[] | undefined;
}

function getMessages() {
  if (!globalThis.__cubesatMessages) {
    globalThis.__cubesatMessages = [];
  }

  return globalThis.__cubesatMessages;
}

export async function GET() {
  return Response.json({
    messages: getMessages().sort((a, b) => a.createdAt - b.createdAt),
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const message: Message = {
    id: crypto.randomUUID(),
    from: body.from ?? "web",
    to: body.to ?? "ground",
    via: body.via ?? "web",
    text: String(body.text ?? ""),
    createdAt: Date.now(),
    delivered: false,
  };

  getMessages().push(message);

  return Response.json(message, { status: 201 });
}