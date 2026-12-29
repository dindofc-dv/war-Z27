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
<h3>🏆 Últ
