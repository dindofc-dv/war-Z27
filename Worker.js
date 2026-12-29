const HTML = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ - Motors</title>
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#070b14">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(600px 400px at 50% -80px,#7c2d1255,transparent),#070b14;color:#fff;font-family:system-ui,Arial,sans-serif}
.wrap{max-width:460px;margin:0 auto;padding:22px 18px 34px}
#telaLogin{min-height:100vh;background:linear-gradient(180deg,#070b14d9 0%,#070b1455 42%,#070b14e6 80%),url("https://raw.githubusercontent.com/dindofc-dv/war-Z27/main/IMG-20261228-WA0122.webp") center/cover no-repeat;display:flex;flex-direction:column;padding:44px 22px 42px}
.logo{font-size:58px;font-weight:900;letter-spacing:5px;text-align:center;color:#22d3ee;text-shadow:0 0 8px #22d3ee,0 0 22px #0891b2,0 0 44px #0891b2}
.logo span{color:#f97316;text-shadow:0 0 8px #fb923c,0 0 22px #ea580c,0 0 44px #ea580c}
.sub{font-size:16px;font-weight:800;letter-spacing:11px;text-align:center;color:#e2e8f0;text-shadow:0 2px 10px #000;margin-top:4px}
.fraseLogin{margin:26px 4px 0;text-align:center;font-size:26px;font-weight:900;line-height:1.4;text-shadow:0 3px 14px #000}
.fraseLogin b{color:#22ff88;text-shadow:0 0 12px #22ff8888}
#passoCpf,#passoNome{margin-top:auto}
input{width:100%;padding:17px;border-radius:16px;border:1px solid #155e75;background:#070b14d9;color:#fff;font-size:18px;text-align:center;outline:none;margin-top:16px}
input:focus{border-color:#22d3ee;box-shadow:0 0 16px #0891b288}
button{width:100%;margin-top:16px;background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:0;border-radius:18px;padding:19px;font-size:19px;font-weight:900;cursor:pointer;box-shadow:0 12px 30px #ea580c66}
button:active{transform:scale(.98)}
#msg{min-height:22px;margin-top:12px;color:#fca5a5;font-weight:700;text-align:center;text-shadow:0 2px 8px #000}
#home,#passoNome{display:none}
.perfil{display:flex;align-items:center;gap:14px;padding:6px 2px 18px}
.avatar{width:62px;height:62px;border-radius:50%;border:2px solid #22d3ee;box-shadow:0 0 14px #0891b288;flex-shrink:0;background:url("https://raw.githubusercontent.com/dindofc-dv/war-Z27/main/IMG-20261228-WA0130.webp") center/cover no-repeat}
.perfil h2{margin:0;font-size:24px}
.perfil p{margin:2px 0 0;color:#7dd3fc;font-size:14px;font-weight:700}
.card{background:linear-gradient(180deg,#00000026 0%,#dc26264d 52%,#450a0ae6 100%),url("https://raw.githubusercontent.com/dindofc-dv/war-Z27/main/IMG-20261228-WA0129.webp") center/cover no-repeat;border:1px solid #fb923caa;border-radius:30px;padding:24px 22px 20px;text-align:left;box-shadow:0 0 28px #f9731666,0 22px 44px #00000088}
.tag{display:inline-block;background:#00000073;border:1px solid #ffffff73;border-radius:999px;padding:7px 15px;font-size:13px;font-weight:900;letter-spacing:2px}
.valor{font-size:96px;font-weight:900;line-height:1;margin:14px 0 4px;letter-spacing:-2px;text-shadow:0 6px 28px #000}
.valor small{font-size:40px;vertical-align:top;letter-spacing:0}
.frase{font-size:18px;font-weight:800;line-height:1.45;margin:6px 0 0;text-shadow:0 2px 12px #000;max-width:300px}
.linhas{background:#00000066;border:1px solid #ffffff40;backdrop-filter:blur(8px);border-radius:20px;padding:6px 16px;margin-top:20px}
.linhas div{display:flex;justify-content:space-between;align-items:center;padding:13px 0;font-weight:800;font-size:16px}
.linhas div+div{border-top:1px solid #ffffff2e}
.linhas b{font-size:19px}
.linhas .verde{color:#22ff88;text-shadow:0 0 12px #22ff8866}
.relogio{margin-top:14px;background:#070b14f2;border:1px solid #22ff8859;border-radius:20px;padding:16px;text-align:center;font-weight:900;font-size:14px;letter-spacing:2px;color:#e2e8f0}
.relogio span{display:block;font-size:46px;font-weight:900;color:#22ff88;letter-spacing:5px;margin-top:4px;text-shadow:0 0 18px #22ff8873}
#vezes{margin:14px 2px 2px;font-weight:800;color:#ffe4e6;text-shadow:0 2px 8px #000;text-align:center}
.indica{margin-top:18px;background:#0f172a;border:1px solid #22ff8855;border-radius:24px;padding:20px;text-align:center;box-shadow:0 0 20px #22ff8822}
.indica h3{margin:0;font-size:21px;line-height:1.35}
.indica h3 b{color:#22ff88}
.indica p{margin:8px 0 0;color:#cbd5e1;font-weight:700;line-height:1.5}
.indica button{background:linear-gradient(180deg,#22c55e,#15803d);box-shadow:0 10px 26px #16a34a55}
.rodape{text-align:center;color:#64748b;font-size:13px;margin-top:18px;line-height:1.6}
#pagamento{display:none;position:fixed;inset:0;background:#070b14f2;z-index:10;padding:40px 22px;text-align:center;overflow-y:auto}
#pagamento h2{font-size:26px;margin:0}
#tempoPix{font-size:64px;font-weight:900;color:#22ff88;letter-spacing:4px;margin:14px 0}
#pagamento p{color:#cbd5e1;font-weight:700;line-height:1.5}
#msgPix{min-height:24px;color:#22ff88;font-weight:900}
.btnVerde{background:linear-gradient(180deg,#22c55e,#15803d);box-shadow:0 10px 26px #16a34a55}
.cancelar{background:none;box-shadow:none;color:#94a3b8}
</style></head><body>
<div id="telaLogin">
<div class="logo">WAR<span>Z</span></div>
<div class="sub">MOTORS</div>
<p class="fraseLogin">E se <b>1 corrida</b> pagasse sua diária inteira?</p>
<div id="passoCpf">
<input id="cpf" inputmode="numeric" placeholder="Digite seu CPF" maxlength="14">
<button onclick="continuar()">CONTINUAR</button>
</div>
<div id="passoNome">
<p style="font-weight:700;text-align:center;text-shadow:0 2px 8px #000">Primeira vez aqui?<br>Qual seu primeiro nome?</p>
<input id="nome" placeholder="Seu primeiro nome" autocomplete="given-name">
<button onclick="cadastrar()">ENTRAR</button>
</div>
<div id="msg"></div>
</div>
<div id="home"><div class="wrap">
<div class="perfil">
<div class="avatar"></div>
<div><h2 id="ola"></h2><p>WARZ - Motors • Motoboy</p></div>
</div>
<div class="card">
<div class="tag">SORTEIO NO PIX</div>
<div class="valor"><small>R$</small>200</div>
<p class="frase">Rodou o dia todo pra fazer a diária? Aqui R$5 pode virar mais que ela.</p>
<div class="linhas">
<div><span>Diária rodando 12h</span><b>R$150</b></div>
<div><span>Aqui, por só R$5</span><b class="verde">R$200</b></div>
</div>
<div class="relogio">VOCÊ PODE IR PRA CASA EM<span id="contagem">--:--:--</span></div>
<p id="vezes">Você ainda não participou hoje.</p>
</div>
<button onclick="participar()">PARTICIPAR POR R$ 5</button>
<div class="indica">
<h3>Indica um amigo e ganha <b>+1 chance grátis</b></h3>
<p>Pra cada amigo que entrar pelo seu link e participar do sorteio, você ganha mais 1 número. Sem limite de amigos.</p>
<button onclick="compartilhar()">COMPARTILHAR NO WHATSAPP</button>
</div>
<p class="rodape">Prêmio pago no Pix<br>Boa sorte, guerreiro!</p>
</div></div>
<div id="pagamento">
<h2>Paga o Pix pra garantir sua vaga</h2>
<div id="tempoPix">02:00</div>
<p>Toca no botão, abre seu banco e cola em <b>Pix copia e cola</b>.<br>Valor: <b>R$5,00</b></p>
<button class="btnVerde" onclick="copiarPix()">COPIAR CÓDIGO PIX</button>
<p id="msgPix"></p>
<button onclick="jaPaguei()">JÁ PAGUEI</button>
<button class="cancelar" onclick="fecharPix()">Cancelar</button>
</div>
<script>
const HORARIOS=[13,20];
const CODIGO_PIX="00020126580014br.gov.bcb.pix01365dc0c879-6d64-471b-b7a0-9c1f1e37625652040000530398654045.005802BR5925WALLACE ARAUJO RODRIGUES 6015Duque de Caxias6211050726f787963044491";
const cpf=document.getElementById("cpf");
const nome=document.getElementById("nome");
let participacoes=Number(localStorage.getItem("participacoes")||0);
let timerPix=null;
const ref=new URLSearchParams(location.search).get("ref");
if(ref)localStorage.setItem("indicadoPor",ref);
function meuCodigo(){
  let c=localStorage.getItem("codigoIndicacao");
  if(!c){
    c=Math.random().toString(36).slice(2,8).toUpperCase();
    localStorage.setItem("codigoIndicacao",c);
  }
  return c;
}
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
    ?"Você já tem "+participacoes+" número(s) no sorteio. Boa sorte!"
    :"Você ainda não participou hoje.";
}
function entrar(n){
  n=bonito(n);
  localStorage.setItem("nome",n);
  localStorage.setItem("cpf",cpf.value);
  meuCodigo();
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
function compartilhar(){
  const link=location.origin+"/?ref="+meuCodigo();
  const texto="E se 1 corrida pagasse sua diária inteira? Entra aí, R$5 pra concorrer a R$200 no Pix: "+link;
  location.href="https://wa.me/?text="+encodeURIComponent(texto);
}
function participar(){
  document.getElementById("pagamento").style.display="block";
  document.getElementById("msgPix").innerText="";
  let s=120;
  const el=document.getElementById("tempoPix");
  el.innerText="02:00";
  clearInterval(timerPix);
  timerPix=setInterval(()=>{
    s--;
    el.innerText=String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
    if(s<=0){fecharPix();alert("Tempo esgotado. Clica em participar de novo.")}
  },1000);
}
async function copiarPix(){
  const msg=document.getElementById("msgPix");
  try{
    await navigator.clipboard.writeText(CODIGO_PIX);
    msg.innerText="Código copiado! Abre seu banco e cola no Pix copia e cola.";
  }catch(e){
    const ta=document.createElement("textarea");
    ta.value=CODIGO_PIX;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    msg.innerText="Código copiado! Abre seu banco e cola no Pix copia e cola.";
  }
}
function fecharPix(){
  clearInterval(timerPix);
  document.getElementById("pagamento").style.display="none";
}
function jaPaguei(){
  fecharPix();
  participacoes++;
  localStorage.setItem("participacoes",participacoes);
  mostrarVezes();
  alert("Número garantido. Boa sorte, guerreiro!");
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
        display: "standalone", background_color: "#070b14", theme_color: "#070b14",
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
