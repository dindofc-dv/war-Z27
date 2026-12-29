const HTML = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ - Motors</title>
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#020617">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(circle at 50% 20%,#0c2a4d,#020617 72%);color:#fff;font-family:Arial,sans-serif;padding:26px 20px;text-align:center}
.logo{font-size:52px;font-weight:900;letter-spacing:5px;color:#22d3ee;text-shadow:0 0 24px #0891b2}
.logo span{color:#f97316}
.sub{font-size:22px;font-weight:900;letter-spacing:8px;margin-top:2px}
.moto{font-size:64px;margin:14px 0 4px}
.prize{background:linear-gradient(160deg,#f97316,#dc2626);border:3px solid #fbbf24;border-radius:22px;padding:20px 14px;margin:18px 0;box-shadow:0 0 34px #f9731688}
.prize small{font-weight:900;letter-spacing:2px}
.prize h1{margin:6px 0;font-size:58px;line-height:1;text-shadow:0 3px 0 #7c2d12}
.prize p{margin:6px 0;font-weight:700}
.times{display:flex;gap:10px;margin-top:14px}
.times div{flex:1;background:#00000055;border:1px solid #ffffff66;border-radius:14px;padding:10px;font-weight:900}
input{width:100%;padding:17px;border-radius:14px;border:2px solid #155e75;background:#0f172acc;color:#fff;font-size:19px;text-align:center;outline:none;margin-top:10px}
button{width:100%;margin-top:12px;background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:0;border-radius:14px;padding:17px;font-size:19px;font-weight:900;cursor:pointer}
#msg{min-height:22px;margin-top:12px;color:#fca5a5;font-weight:700}
.loc{background:#0f172acc;border:1px solid #155e75;border-radius:18px;padding:16px;margin-top:14px;color:#bae6fd}
.loc b{color:#fff}
#home{display:none}
.card{background:#0f172acc;border:1px solid #155e75;border-radius:18px;padding:20px;margin:14px 0}
</style></head><body>
<div class="logo">WAR<span>Z</span></div>
<div class="sub">MOTORS</div>
<div class="moto">🏍️💨</div>
<div class="prize">
<small>🔥 2 SORTEIOS POR DIA 🔥</small>
<h1>R$ 200</h1>
<p>NO PIX EM CADA SORTEIO!</p>
<p>Participe quantas vezes quiser.<br>Quanto mais participa, mais chances!</p>
<div class="times"><div>☀️ HOJE<br>10h</div><div>🌙 HOJE<br>20h</div></div>
</div>
<div id="login">
<input id="nome" placeholder="Seu primeiro nome" autocomplete="given-name">
<input id="cpf" inputmode="numeric" placeholder="Digite seu CPF" maxlength="14">
<button onclick="entrar()">ENTRAR</button>
<div id="msg"></div>
</div>
<div id="home">
<div class="card"><b id="ola"></b><p>Você entrou! 🎉<br>Se ganhar, o Pix cai no seu CPF.</p></div>
<button onclick="alert('Pagamento vem na próxima etapa!')">🎟️ PARTICIPAR POR R$ 5</button>
</div>
<div class="loc">📍 <b>Localização em tempo real grátis</b><br>Compartilhe com quem você confia e rode tranquilo.</div>
<script>
const cpf=document.getElementById("cpf");
const nome=document.getElementById("nome");
nome.value=localStorage.getItem("nome")||"";
cpf.value=localStorage.getItem("cpf")||"";
cpf.oninput=()=>{
  let v=cpf.value.replace(/\\D/g,"").slice(0,11);
  v=v.replace(/(\\d{3})(\\d)/,"$1.$2").replace(/(\\d{3})(\\d)/,"$1.$2").replace(/(\\d{3})(\\d{1,2})$/,"$1-$2");
  cpf.value=v;
};
function cpfValido(c){
  c=c.replace(/\\D/g,"");
  if(c.length!==11||/^(\\d)\\1+$/.test(c))return false;
  for(let t=9;t<11;t++){
    let s=0;
    for(let i=0;i<t;i++)s+=Number(c[i])*(t+1-i);
    if(((s*10)%11)%10!==Number(c[t]))return false;
  }
  return true;
}
function entrar(){
  const n=nome.value.trim().split(" ")[0];
  if(n.length<2){
    document.getElementById("msg").innerText="Digita seu primeiro nome aí.";
    return;
  }
  if(!cpfValido(cpf.value)){
    document.getElementById("msg").innerText="CPF inválido, confere aí.";
    return;
  }
  localStorage.setItem("nome",n);
  localStorage.setItem("cpf",cpf.value);
  document.getElementById("login").style.display="none";
  document.getElementById("home").style.display="block";
  document.getElementById("ola").innerText="Fala, "+n+"! 🏍️";
}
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
        name: "WARZ - Motors", short_name: "WARZ Motors", id: "/", start_url: "/", scope: "/",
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
