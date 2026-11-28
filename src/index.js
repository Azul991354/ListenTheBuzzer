export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/" || u.pathname === "/m.html") {
      u.pathname = "/mob.html";
      return env.ASSETS.fetch(new Request(u, req));
    }
    u.protocol = "http:";
    u.hostname = "websdr.ewi.utwente.nl";
    u.port = "8901";
    return fetch(new Request(u, req));
  }
};
