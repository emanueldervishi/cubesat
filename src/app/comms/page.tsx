"use client";

import { useEffect, useMemo, useState } from "react";

type Message = {
  id: string;
  from: string;
  to: string;
  via: string;
  text: string;
  createdAt: number;
  delivered: boolean;
};

const users = [
  {
    id: "GS-001",
    name: "Ground ESP Node",
    role: "LoRa Local Web Terminal",
    ip: "192.168.4.1",
    status: "online",
    signal: "LoRa",
  },
  {
    id: "SAT-01",
    name: "Satellite Relay",
    role: "LoRa + Web Bridge",
    ip: "192.168.0.202",
    status: "online",
    signal: "WiFi + LoRa",
  },
];

export default function CommunicationPage() {
  const [selectedId, setSelectedId] = useState(users[0].id);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");

  const selected = useMemo(
    () => users.find((u) => u.id === selectedId) ?? users[0],
    [selectedId]
  );

  async function fetchMessages() {
    const res = await fetch("/api/messages", { cache: "no-store" });
    const data = await res.json();
    return (data.messages ?? []) as Message[];
  }

  async function refreshMessages() {
    const next = await fetchMessages();
    setMessages(next);
  }

  async function sendMessage() {
    if (!text.trim()) return;

    await fetch("/api/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "web",
        to: "ground",
        via: "web",
        text,
      }),
    });

    setText("");
    refreshMessages();
  }

  useEffect(() => {
    let cancelled = false;

    const tick = async () => {
      try {
        const next = await fetchMessages();
        if (!cancelled) {
          setMessages(next);
        }
      } catch {
        // Ignore polling errors.
      }
    };

    const timeoutId = window.setTimeout(() => {
      void tick();
    }, 0);

    const intervalId = window.setInterval(() => {
      void tick();
    }, 1000);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <main className="flex h-[100svh] flex-col overflow-hidden bg-[#040913] px-3 pb-4 pt-16 text-white sm:px-6 sm:pb-6 lg:pb-6 lg:pl-28 lg:pr-6 lg:pt-6">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.22),transparent_34%),radial-gradient(circle_at_90%_20%,rgba(59,130,246,0.16),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent_20%)]" />

      <section className="relative mx-auto grid min-h-0 w-full max-w-[1500px] flex-1 grid-rows-[auto_auto_minmax(0,1fr)_auto] gap-5 lg:grid-cols-[360px_minmax(0,1fr)_320px] lg:grid-rows-[auto_minmax(0,1fr)]">
        <div className="lg:col-span-3">
          <div className="text-[34px] font-semibold tracking-[-0.06em] sm:text-[44px]">
            Mission Communication
          </div>
          <p className="mt-1 max-w-[70ch] text-white/48">
            Local ground node chat routed through LoRa into the satellite web bridge.
          </p>
        </div>

        <aside className="flex min-h-0 max-h-64 flex-col rounded-[32px] border border-white/[0.08] bg-white/[0.035] p-4 shadow-2xl backdrop-blur-2xl lg:max-h-none">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/40">
              Active Nodes
            </div>
            <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
              Live
            </span>
          </div>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
            {users.map((user) => (
              <button
                key={user.id}
                onClick={() => setSelectedId(user.id)}
                className={`w-full rounded-[24px] border p-4 text-left transition ${
                  selectedId === user.id
                    ? "border-sky-300/30 bg-sky-300/[0.10] shadow-[0_0_35px_rgba(56,189,248,0.16)]"
                    : "border-white/[0.06] bg-black/20 hover:bg-white/[0.055]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-200/15 bg-sky-300/10 text-sm font-semibold text-sky-100">
                    {user.id.slice(0, 2)}
                  </div>

                  <div className="min-w-0">
                    <div className="truncate font-medium text-white">{user.name}</div>
                    <div className="text-sm text-white/42">{user.role}</div>
                  </div>

                  <span className="ml-auto h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.9)]" />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-white/42">
                  <div className="rounded-2xl bg-white/[0.04] px-3 py-2">
                    IP <span className="block text-white/80">{user.ip}</span>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] px-3 py-2">
                    Link <span className="block text-white/80">{user.signal}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        <section className="flex min-h-0 flex-col overflow-hidden rounded-[32px] border border-white/[0.08] bg-[linear-gradient(180deg,rgba(12,24,44,0.78),rgba(4,10,22,0.86))] shadow-2xl backdrop-blur-2xl">
          <header className="border-b border-white/[0.07] p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-200/15 bg-sky-300/10 font-semibold text-sky-100">
                {selected.id.slice(0, 2)}
              </div>

              <div>
                <div className="text-xl font-semibold tracking-[-0.03em]">
                  {selected.name}
                </div>
                <div className="text-sm text-white/42">
                  {selected.id} · {selected.ip} · {selected.signal}
                </div>
              </div>

              <div className="ml-auto rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
                LoRa relay active
              </div>
            </div>
          </header>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-6">
            {messages.length === 0 && (
              <div className="rounded-[26px] border border-white/[0.07] bg-white/[0.04] px-5 py-4 text-white/42">
                No messages yet. Send one from the web or the Ground ESP local page.
              </div>
            )}

            {messages.map((message) => {
              const mine = message.from === "web";

              return (
                <div
                  key={message.id}
                  className={`flex ${mine ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[72%] rounded-[26px] border px-5 py-4 shadow-xl ${
                      mine
                        ? "border-sky-300/20 bg-sky-400/15"
                        : "border-white/[0.07] bg-white/[0.055]"
                    }`}
                  >
                    <div className="mb-1 text-xs uppercase tracking-[0.18em] text-white/35">
                      {message.from} → {message.to} · {message.via}
                    </div>

                    <div className="text-[15px] leading-6 text-white/88">
                      {message.text}
                    </div>

                    <div className="mt-3 text-xs text-white/35">
                      {new Date(message.createdAt).toLocaleTimeString()}
                      {message.delivered ? " · delivered" : " · pending"}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <footer className="border-t border-white/[0.07] p-5">
            <div className="flex gap-3">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") sendMessage();
                }}
                placeholder="Write message to Ground ESP..."
                className="h-14 flex-1 rounded-2xl border border-white/[0.08] bg-black/25 px-5 text-sm text-white outline-none placeholder:text-white/30 focus:border-sky-300/35"
              />

              <button
                onClick={sendMessage}
                className="rounded-2xl border border-sky-300/30 bg-sky-400/10 px-6 text-sm font-medium text-sky-100 transition hover:bg-sky-400/20"
              >
                Send
              </button>
            </div>
          </footer>
        </section>

        <aside className="min-h-0 max-h-64 overflow-y-auto  gap-4 pr-1 sm:max-h-80 lg:max-h-none">
          <div className="rounded-[32px] border border-white/[0.08] mb-4 bg-white/[0.035] p-5 shadow-2xl backdrop-blur-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/38">
              Selected Node
            </div>

            <div className="mt-5 text-3xl font-semibold tracking-[-0.06em]">
              {selected.id}
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/[0.06] pb-3">
                <span className="text-white/42">Name</span>
                <span>{selected.name}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.06] pb-3">
                <span className="text-white/42">IP</span>
                <span>{selected.ip}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.06] pb-3">
                <span className="text-white/42">Link</span>
                <span>{selected.signal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/42">Status</span>
                <span className="text-emerald-300">{selected.status}</span>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/[0.08] mb-4  bg-white/[0.035] p-5 shadow-2xl backdrop-blur-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/38">
              Quick Messages
            </div>

            <div className="mt-5 grid gap-3">
              <button
                onClick={() => setText("Requesting LoRa link check.")}
                className="rounded-2xl border border-sky-300/25 bg-sky-400/10 px-4 py-3 text-sm text-sky-100"
              >
                Link Check
              </button>

              <button
                onClick={() => setText("Confirm ground station signal status.")}
                className="rounded-2xl border border-emerald-300/25 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100"
              >
                Signal Status
              </button>

              <button
                onClick={() => setText("Emergency stop command acknowledged?")}
                className="rounded-2xl border border-rose-300/25 bg-rose-400/10 px-4 py-3 text-sm text-rose-100"
              >
                Emergency Check
              </button>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/[0.08] mb-4 bg-white/[0.035] p-5 shadow-2xl backdrop-blur-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/38">
              Link Path
            </div>

            <div className="mt-5 space-y-3 text-sm text-white/72">
              <div className="rounded-2xl bg-white/[0.04] p-3">Ground Phone Local Page</div>
              <div className="ml-5 h-5 border-l border-sky-300/30" />
              <div className="rounded-2xl bg-white/[0.04] p-3">Ground ESP WiFi AP</div>
              <div className="ml-5 h-5 border-l border-sky-300/30" />
              <div className="rounded-2xl bg-white/[0.04] p-3">LoRa Packet</div>
              <div className="ml-5 h-5 border-l border-sky-300/30" />
              <div className="rounded-2xl bg-sky-400/10 p-3 text-sky-100">Satellite ESP → Next.js</div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}