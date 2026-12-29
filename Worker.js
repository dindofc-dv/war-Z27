export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/manifest.webmanifest") {
      return Response.json({
        name: "WARZ",
        short_name: "WARZ",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#020617",
        theme_color: "#020617",
        icons: [
          { src: "https://placehold.co/192x192/0284c7/ffffff/png?text=W", sizes: "192x192", type: "image/png" },
          { src: "https://placehold.co/512x512/0284c7/ffffff/png?text=W", sizes: "512x512", type: "image/png" }
        ]
      });
    }

    if (url.pathname === "/sw.js") {
      return new Response(
        "self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request))})",
        { headers: { "content-type": "application/javascript" } }
      );
    }

    return new Response(`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ</title>
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#020617">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(circle at 50% 35%,#0c2a4d,#020617 70%);color:#fff;font-family:Arial,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;padding:24px;text-align:center}
h1{margin:0;font-size:64px;font-weight:900;letter-spacing:8px;color:#22d3ee;text-shadow:0 0 24px #0891b2}
h1 span{color:#f97316}
button{background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:0;border-radius:16px;padding:17px 30px;font-size:18px;font-weight:900;box-shadow:0 6px 22px #ea580c66;cursor:pointer}
#msg{color:#bae6fd;font-size:15px;max-width:320px;line-height:1.5;min-height:44px}
</style></head><body>
<h1>WAR<span>Z</span></h1>
<button id="install">⬇️ Baixar pra tela inicial</button>
<div id="msg"></div>
<script>
let promptInstall=null;
if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js");
window.addEventListener("beforeinstallprompt",e=>{
  e.preventDefault();
  promptInstall=e;
});
document.getElementById("install").onclick=async()=>{
  if(promptInstall){
    promptInstall.prompt();
    const r=await promptInstall.userChoice;
    document.getElementById("msg").innerText=
      r.outcome==="accepted"?"Pronto! Procura o WARZ na sua tela inicial.":"Cancelou? Toca de novo quando quiser.";
    promptInstall=null;
  }else{
    document.getElementById("msg").innerText=
      "Toca nos três pontinhos ⋮ do Chrome, depois em 'Adicionar à tela inicial' ou 'Instalar aplicativo'.";
  }
};
window.addEventListener("appinstalled",()=>{
  document.getElementById("msg").innerText="Instalado! Já tá na sua tela inicial 🎉";
});
</script></body></html>`,{headers:{"content-type":"text/html;charset=utf-8"}});
  }
}
