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
.compara{background:#00000055;border:1px solid #ffffff66;border-radius:14px;padding:12px;margin-top:14px;font-weight:700;line-height:1.7}
.compara b{color:#22ff88;text-shadow:0 0 10px #22ff88}
.relogio{background:#00000066;border:2px solid #22ff88;border-radius:14px;padding:12px;margin-top:12px;font-weight:900}
.relogio span{display:block;font-size:34px;color:#22ff88;text-shadow:0 0 14px #22ff88;letter-spacing:3px}
input{width:100%;padding:17px;border-radius:14px;border:2px solid #155e75;background:#0f172acc;color:#fff;font-size:19px;text-align:center;outline:none;margin-top:10px}
button{width:100%;margin-top:12px;background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:0;border-radius:14px;padding:17px;font-size:19px;font-weight:900;cursor:pointer}
#msg{min-height:22px;margin-top:12px;color:#fca5a5;font-weight:700}
#home,#passoNome{display:none}
.perfil{display:flex;align-items:center;gap:14px;background:#0f172acc;border:1px solid #155e75;border-radius:20px;padding:16px;text-align:left}
.avatar{width:68px;height:68px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#0ea5e9,#082f49);border:3px solid #22d3ee;display:flex;align-items:center;justify-content:center;font-size:36px;flex-shrink:0}
.perfil h2{margin:0;font-size:24px}
.perfil p{margin:3px 0 0;color:#7dd3fc;font-weight:700}
.feed{background:#0f172acc;border:1px solid #155e75;border-radius:18px;padding:16px;margin-top:14px;text-align:left}
.feed h3{margin:0 0 10px}
.feed p{margin:8px 0;color:#bae6fd}
.feed b{color:#22ff88;text-shadow:0 0 10px #22ff88}
.janela{height:118px;overflow:hidden}
.lista{animation:subir 9s linear infinite}
@keyframes subir{0%{transform:translateY(0)}100%{transform:translateY(-50%)}}
</style></head><body>
<div id="telaLogin">
<div class="logo">WAR<span>Z</span></div>
<div class="sub">MOTORS</div>
<div class="moto">🏍️💨</div>
<div id="passoCpf">
<input id="cpf" inputmode="numeric" placeholder="Digite seu CPF" maxlength="14">
<button onclick="continuar()">CONTINUAR</button>
</div>
<div id="passoNome">
<p style="font-weight:700">Primeira vez aqui? 😄<br>Qual seu primeiro nome?</p>
<input id="nome" placeholder="Seu primeiro nome" autocomplete="given-name">
<button onclick="cadastrar()">ENTRAR</button>
</div>
<div id="msg"></div>
</div>
<div id="home">
<div class="perfil">
<div class="avatar">🏍️</div>
<div><h2 id="ola"></h2><p>WARZ - Motors • Motoboy</p></div>
</div>
<div class="prize">
<small>🔥 SORTEIO NO PIX 🔥</small>
<h1>R$ 200</h1>
<p>Rodou o dia todo pra fazer a diária?<br>Aqui R$5 pode virar mais que ela. 🍀</p>
<div class="compara">🏍️ Diária rodando 12h = R$150<br>🎟️ Aqui = <b>R$200 por R$5</b></div>
<div class="relogio">⏰ PRÓXIMO SORTEIO EM<span id="contagem">--:--:--</span></div>
<p id="vezes">Você ainda não participou hoje.</p>
</div>
<button onclick="participar()">🎟️ PARTICIPAR POR R$ 5</button>
<div class="feed">
<h3>🏆 Últimos ganhadores</h3>
<div class="janela"><div class="lista" id="ganhadores"></div></div>
</div>
</div>
<script>
const GANHADORES=[];
const HORARIOS=[13,20];
const cpf=document.getElementById("cpf");
const nome=document.getElementById("nome");
let participacoes=Number(localStorage.getItem("participacoes")||0);
function mostrarGanhadores(){
  const box=document.getElementById("ganhadores");
  if(!GANHADORES.length){
    box.innerHTML="<p>Aguardando o primeiro ganhador... pode ser você! 👀</p>";
    return;
  }
  const item=g=>"<p>🏆 <b>"+g.nome.slice(0,4)+"***</b> &nbsp; CPF <b>"+g.cpf.replace(/\\D/g,"").slice(0,3)+".***.***-**</b> &nbsp; R$200 no Pix</p>";
  const html=GANHADORES.map(item).join("");
  box.innerHTML=html+html;
}
mostrarGanhadores();
function tick(){
  const agora=new Date();
  let alvo=null;
  for(const h of HORARIOS){
    const t=new Date(agora);t.setHours(h,0,0,0);
    if(t>agora){alvo=t;break}
  }
  if(!alvo){alvo=new Date(agora);alvo.setDate(alvo.getDate()+1);alvo.setHours(HORARIOS[0],0,0,0)}
  let s=Math.floor((alvo-agora)/1000);
  const hh=String(Math.floor(s/3600)).padStart(2,"0");
  const mm=String(Math.floor(s%3600/60)).padStart(2,"0");
  const ss=String(s%60).padStart(2,"0");
  document.getElementById("contagem").innerText=hh+":"+mm+":"+ss;
}
tick();setInterval(tick,1000);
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
function erro(t){document.getElementById("msg").innerText=t}
function bonito(n){return n.charAt(0).toUpperCase()+n.slice(1).toLowerCase()}
function mostrarVezes(){
  document.getElementById("vezes").innerText=participacoes>0
    ?"Você já participou "+participacoes+"x. Boa sorte! 🍀"
    :"Você ainda não participou hoje.";
}
function entrar(n){
  n=bonito(n);
  localStorage.setItem("nome",n);
  localStorage.setItem("cpf",cpf.value);
  document.getElementById("telaLogin").style.display="none";
  document.getElementById("home").style.display="block";
  document.getElementById("ola").innerText="Fala, "+n+"!";
  mostrarVezes();
}
function continuar(){
  erro("");
  if(!cpfValido(cpf.value)){erro("CPF inválido, confere aí.");return}
  const salvoCpf=localStorage.getItem("cpf");
  const salvoNome=localStorage.getItem("nome");
  if(salvoCpf===cpf.value&&salvoNome){entrar(salvoNome);return}
  document.getElementById("passoCpf").style.display="none";
  document.getElementById("passoNome").style.display="block";
  nome.focus();
}
function cadastrar(){
  const n=nome.value.trim().split(" ")[0];
  if(n.length<2){erro("Digita seu primeiro nome aí.");return}
  entrar(n);
}
function participar(){
  participacoes++;
  localStorage.setItem("participacoes",participacoes);
  mostrarVezes();
  alert("Pagamento vem na próxima etapa. Boa sorte! 🍀");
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
