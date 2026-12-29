const HTML = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ</title>
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#020617">
<style>
body{margin:0;min-height:100vh;background:radial-gradient(circle at 50% 35%,#0c2a4d,#020617 70%);color:#fff;font-family:Arial,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;text-align:center}
h1{margin:0;font-size:64px;font-weight:900;letter-spacing:8px;color:#22d3ee;text-shadow:0 0 24px #0891b2}
h1 span{color:#f97316}
button{background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:0;border-radius:16px;padding:17px 30px;font-size:18px;font-weight:900;cursor:pointer}
#msg{color:#bae6fd;font-size:15px;max-width:320px;line-height:1.5}
</style></head><body>
<h1>WAR<span>Z</span></h1>
<button id="b">⬇️ Baixar o app</button>
<div id="msg"></div>
<script>
let p=null;
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js");
addEventListener("beforeinstallprompt",e=>{e.preventDefault();p=e});
document.getElementById("b").onclick=()=>{
  if(p){p.prompt()}
  else{document.getElementById("msg").innerText="Baixa o APK pelo botão de download do site."}
};
</script></body></html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/.well-known/assetlinks.json") {
      return Response.json([{
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: "com.warz.play",
          sha256_cert_fingerprints: ["E5:4E:0E:66:9D:A6:FE:39:D8:80:D9:EB:68:4C:34:B2:D4:1D:4D:06:A1:0B:30:BF:BC:CD:18:37:F7:FC:2D:7F"]
        }
      }]);
    }
    if (url.pathname === "/manifest.webmanifest") {
      return Response.json({
        name: "WARZ", short_name: "WARZ", id: "/", start_url: "/", scope: "/",
        display: "standalone", background_color: "#020617", theme_color: "#020617",
        icons: [
          { src: "https://www.gstatic.com/images/branding/product/2x/chrome_192dp.png", sizes: "192x192", type: "image/png" },
          { src: "https://www.gstatic.com/images/branding/product/2x/chrome_512dp.png", sizes: "512x512", type: "image/png" }
        ]
      });
    }
    if (url.pathname === "/sw.js") {
      return new Response(
        "addEventListener('install',e=>skipWaiting());addEventListener('fetch',e=>e.respondWith(fetch(e.request)))",
        { headers: { "content-type": "application/javascript" } }
      );
    }
    return new Response(HTML, { headers: { "content-type": "text/html;charset=utf-8" } });
  }
}
