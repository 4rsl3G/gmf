import { getAccessToken, getAuthMode } from "@/lib/auth";

const WS_URL = process.env.NEXT_PUBLIC_WS_URL!;
type Handler = (msg: any) => void;

class PansaWS {
  ws: WebSocket | null = null;
  handlers = new Set<Handler>();

  connect() {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;

    this.ws = new WebSocket(WS_URL);

    this.ws.onopen = () => {
      const mode = getAuthMode();
      // enterprise cookie mode: backend should accept cookie at WS upgrade OR accept token message optionally
      const token = getAccessToken();
      if (token) this.ws?.send(JSON.stringify({ type: "auth", token }));
      else if (mode === "cookie") this.ws?.send(JSON.stringify({ type: "auth_cookie" }));
    };

    this.ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        for (const h of this.handlers) h(msg);
      } catch {}
    };

    this.ws.onclose = () => setTimeout(() => this.connect(), 1500);
  }

  on(handler: Handler) {
    this.handlers.add(handler);
    return () => this.handlers.delete(handler);
  }
}

export const pansaWS = new PansaWS();