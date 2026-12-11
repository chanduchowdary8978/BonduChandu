const cors = (request) => {
  const origin = request.headers.get("Origin") || "";
  const allowed = "https://chanduchowdary8978.github.io";
  return {
    "Access-Control-Allow-Origin": origin === allowed ? origin : allowed,
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
};
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", ...headers }
});
const b64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
async function sign(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  return b64(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value)));
}
async function validToken(token, env) {
  if (!token || !env.SESSION_SECRET) return false;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || await sign(payload, env.SESSION_SECRET) !== signature) return false;
  try { const data = JSON.parse(atob(payload.replace(/-/g,"+").replace(/_/g,"/"))); return data.exp > Date.now(); } catch { return false; }
}
async function handle(request, env) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") return new Response(null, {status:204, headers:cors(request)});
  if (url.pathname === "/health") return json({ok:true,service:"portfolio-analytics"},200,cors(request));
  if (url.pathname === "/collect" && request.method === "POST") {
    const body = await request.json().catch(()=>null);
    if (!body || typeof body.visitorId !== "string" || typeof body.sessionId !== "string" ||
        typeof body.event !== "string" || typeof body.path !== "string") return json({error:"Invalid event"},400,cors(request));
    if (body.visitorId.length > 80 || body.sessionId.length > 80 || body.path.length > 300) return json({error:"Invalid event"},400,cors(request));
    const event = ["page_view","project_open","github_click","demo_click","resume_download","faq_open"].includes(body.event) ? body.event : "custom";
    const ref = request.headers.get("Referer") || "";
    let refHost = null; try { refHost = ref ? new URL(ref).hostname.slice(0,120) : null; } catch {}
    const device = ["mobile","tablet","desktop"].includes(body.device) ? body.device : "unknown";
    const country = request.cf?.country || null;
    await env.ANALYTICS_DB.prepare("INSERT INTO events(visitor_id,session_id,event_name,page_path,referrer_host,device_type,country_code) VALUES(?,?,?,?,?,?,?)")
      .bind(body.visitorId,body.sessionId,event,body.path,refHost,device,country).run();
    return json({ok:true},200,cors(request));
  }
  if (url.pathname === "/login" && request.method === "POST") {
    const body = await request.json().catch(()=>null);
    if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET || !body || body.password !== env.ADMIN_PASSWORD) return json({error:"Invalid credentials"},401,cors(request));
    const payload = btoa(JSON.stringify({exp:Date.now()+8*60*60*1000}));
    const token = payload+"."+await sign(payload,env.SESSION_SECRET);
    return json({token,expiresIn:28800},200,cors(request));
  }
  if (url.pathname === "/stats" && request.method === "GET") {
    const token = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i,"");
    if (!await validToken(token,env)) return json({error:"Unauthorized"},401,cors(request));
    const days = Math.min(90,Math.max(1,Number(url.searchParams.get("days") || 30)));
    const since = new Date(Date.now()-days*86400000).toISOString();
    const db = env.ANALYTICS_DB;
    const [totals,daily,pages,events,devices,countries,sources] = await Promise.all([
      db.prepare("SELECT COUNT(*) page_views, COUNT(DISTINCT visitor_id) unique_visitors, COUNT(DISTINCT session_id) sessions FROM events WHERE event_name='page_view' AND created_at>=?").bind(since).first(),
      db.prepare("SELECT substr(created_at,1,10) day, COUNT(*) page_views, COUNT(DISTINCT visitor_id) visitors FROM events WHERE event_name='page_view' AND created_at>=? GROUP BY day ORDER BY day").bind(since).all(),
      db.prepare("SELECT page_path path, COUNT(*) views, COUNT(DISTINCT visitor_id) visitors FROM events WHERE event_name='page_view' AND created_at>=? GROUP BY page_path ORDER BY views DESC LIMIT 12").bind(since).all(),
      db.prepare("SELECT event_name event, COUNT(*) count FROM events WHERE created_at>=? GROUP BY event_name ORDER BY count DESC").bind(since).all(),
      db.prepare("SELECT device_type device, COUNT(*) count FROM events WHERE event_name='page_view' AND created_at>=? GROUP BY device_type ORDER BY count DESC").bind(since).all(),
      db.prepare("SELECT COALESCE(country_code,'Unknown') country, COUNT(DISTINCT visitor_id) visitors FROM events WHERE event_name='page_view' AND created_at>=? GROUP BY country ORDER BY visitors DESC LIMIT 10").bind(since).all(),
      db.prepare("SELECT COALESCE(referrer_host,'Direct') source, COUNT(*) visits FROM events WHERE event_name='page_view' AND created_at>=? GROUP BY source ORDER BY visits DESC LIMIT 10").bind(since).all()
    ]);
    return json({rangeDays:days,totals,daily:daily.results,pages:pages.results,events:events.results,devices:devices.results,countries:countries.results,sources:sources.results},200,cors(request));
  }
  return json({error:"Not found"},404,cors(request));
}
export default { fetch(request,env) { return handle(request,env).catch(()=>json({error:"Internal server error"},500,cors(request))); } };