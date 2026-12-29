const HTML = `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ - Motors</title>
<link rel="manifest" href="/manifest.webmanifest">
<meta name="theme-color" content="#070b14">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:#070b14;color:#fff;font-family:system-ui,Arial,sans-serif;padding:22px 18px 34px}
.wrap{max-width:460px;margin:0 auto}
.logo{font-size:44px;font-weight:900;letter-spacing:4px;color:#22d3ee;text-align:center}
.logo span{color:#f97316}
.sub{font-size:15px;font-weight:800;letter-spacing:9px;text-align:center;color:#94a3b8;margin-top:2px}
.moto{font-size:56px;text-align:center;margin:18px 0 6px}
input{width:100%;padding:17px;border-radius:16px;border:1px solid #1e293b;background:#0f172a;color:#fff;font-size:18px;text-align:center;outline:none;margin-top:14px}
input:focus{border-color:#22d3ee}
button{width:100%;margin-top:14px;background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:0;border-radius:16px;padding:18px;font-size:18px;font-weight:900;cursor:pointer;box-shadow:0 10px 26px #ea580c55}
button:active{transform:scale(.98)}
#msg{min-height:22px;margin-top:12px;color:#fca5a5;font-weight:700;text-align:center}
#home,#passoNome{display:none}
.perfil{display:flex;align-items:center;gap:14px;padding:6px 2px 18px}
.avatar{width:60px;height:60px;border-radius:50%;background:#0f172a;border:2px solid #22d3ee;display:flex;align-items:center;justify-content:center;font-size:30px;flex-shrink:0}
.perfil h2{margin:0;font-size:23px}
.perfil p{margin:2px 0 0;color:#7dd3fc;font-size:14px;font-weight:700}
.card{background:linear-gradient(165deg,#f97316,#dc2626);border-radius:26px;padding:26px 20px 22px;text-align:center;box-shadow:0 18px 40px #dc262655}
.tag{display:inline-block;background:#00000055;border:1px solid #ffffff55;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:900;letter-spacing:2px}
.valor{font-size:74px;font-weight:900;line-height:1.05;margin:10px 0 2px;letter-spacing:-1px}
.valor small{font-size:34px;vertical-align:top}
.frase{font-size:17px;font-weight:700;line-height:1.45;margin:8px 6px 0}
.linhas{background:#00000045;border-radius:18px;padding:14px 16px;margin-top:18px;text-align:left;font-weight:700;line-height:2}
.linhas b{color:#22ff88}
.relogio{margin-top:14px;background:#070b14;border-radius:18px;padding:14px;font-weight:800;font-size:14px;letter-spacing:1px;color:#cbd5e1}
.relogio span{display:block;font-size:40px;font-weight:900;color:#22ff88;letter-spacing:4px;margin-top:2px}
#vezes{margin:16px 0 0;font-weight:700;color:#ffe4e6}
.rodape{text-align:center;color:#64748b;font-size:13px;margin-top:18px;line-height:1.6}
</style></head><body>
<div class="wrap">
<div id="telaLogin">
<div class="logo">WAR<span>Z</span></div>
<div class="sub">MOTORS</div>
<div class="moto">🏍️💨</div>
<div id="passoCpf">
<input id="cpf" inputmode="numeric" placeholder="Digite seu CPF" maxlength="14">
<button onclick="continuar()">CONTINUAR</button>
</div>
<div id="passoNome">
<p style="font-weight:700;text-align:center">Primeira vez aqui? 😄<br>Qual seu primeiro nome?</p>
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
<div class="card">
<div class="tag">🔥 SORTEIO NO PIX</div>
<div class="valor"><small>R$</small>200</div>
<p class="frase">Rodou o dia todo pra fazer a diária?<br>Aqui R$5 pode virar mais que ela. 🍀</p>
<div class="linhas">
🏍️ Diária rodando 12h &nbsp;→&nbsp; R$150<br>
🎟️ Aqui &nbsp;→&nbsp; <b>R$200 por só R$5</b>
</div>
<div class="relogio">⏰ PRÓXIMO SORTEIO EM<span id="contagem">--:--:--</span></div>
<p id="vezes">Você ainda não participou hoje.</p>
