const ORIGIN = "http://websdr.ewi.utwente.nl:8901";

export default {
  async fetch(req, env) {
    const u = new URL(req.url);

    // Prueba de diagnóstico del websocket
    if (u.pathname === "/_wstest") {
      try {
        const r = await fetch(ORIGIN + "/~~stream?v=11", {
          headers: { Upgrade: "websocket", Origin: ORIGIN }
        });
        return new Response(
          "status " + r.status + "\nwebSocket " + !!r.webSocket + "\n" +
          [...r.headers].map(h => h.join(": ")).join("\n")
        );
      } catch (e) {
        return new Response("error " + e);
      }
    }

    // Mi página
    if (u.pathname === "/" || u.pathname === "/m.html") {
      u.pathname = "/mob.html";
      return env.ASSETS.fetch(new Request(u, req));
    }

    // Todo lo demás (scripts y websockets) va a Twente
    u.protocol = "http:";
    u.hostname = "websdr.ewi.utwente.nl";
    u.port = "8901";
    const r = new Request(u, req);
    r.headers.set("Origin", ORIGIN);
    r.headers.delete("Referer");
    return fetch(r);
  }
};
