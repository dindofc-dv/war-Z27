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
#passoCpf{margin-top:auto}
input{width:100%;padding:17px;border-radius:16px;border:1px solid #155e75;background:#070b14d9;color:#fff;font-size:18px;text-align:center;outline:none;margin-top:16px}
input:focus{border-color:#22d3ee;box-shadow:0 0 16px #0891b288}
button{width:100%;margin-top:16px;background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:0;border-radius:18px;padding:19px;font-size:19px;font-weight:900;cursor:pointer;box-shadow:0 12px 30px #ea580c66}
button:active{transform:scale(.98)}
#msg{min-height:22px;margin-top:12px;color:#fca5a5;font-weight:700;text-align:center;text-shadow:0 2px 8px #000}
#home{display:none}
.perfil{display:flex;align-items:center;gap:14px;padding:6px 2px 18px}
.avatar{width:62px;height:62px;border-radius:50%;border:2px solid #22d3ee;box-shadow:0 0 14px #0891b288;flex-shrink:0;background:url("https://raw.githubusercontent.com/dindofc-dv/war-Z27/main/IMG-20261228-WA0130.webp") center/cover no-repeat}
.perfil h2{margin:0;font-size:24px}
.perfil p{margin:2px 0 0;color:#7dd3fc;font-size:14px;font-weight:700}
.card{background:linear-gradient(180deg,#00000026 0%,#dc26264d 52%,#450a0ae6 100%),url("https://raw.githubusercontent.com/dindofc-dv/war-Z27/main/IMG-20261228-WA0129.webp") center/cover no-repeat;border:1px solid #fb923caa;border-radius:30px;padding:24px 22px 20px;text-align:left;box-shadow:0 0 28px #f9731666,0 22px 44px #00000088}
.tag{display:inline-block;background:#00000073;border:1px solid #ffffff73;border-radius:999px;padding:7px 15px;font-size:13px;font-weight:900;letter-spacing:2px}
.valor{display:flex;align-items:baseline;gap:6px;font-size:96px;font-weight:900;line-height:1;margin:14px 0 4px;letter-spacing:-2px;text-shadow:0 6px 28px #000}
.valor small{font-size:40px;letter-spacing:0}
.frase{font-size:18px;font-weight:800;line-height:1.45;margin:6px 0 0;text-shadow:0 2px 12px #000;max-width:300px}
.linhas{background:#00000066;border:1px solid #ffffff40;backdrop-filter:blur(8px);border-radius:20px;padding:6px 16px;margin-top:20px}
.linhas div{display:flex;justify-content:space-between;align-items:center;padding:13px 0;font-weight:800;font-size:16px}
.linhas div+div{border-top:1px solid #ffffff2e}
.linhas b{font-size:19px}
.linhas .verde{color:#22ff88;text-shadow:0 0 12px #22ff8866}
.relogio{margin-top:14px;background:#070b14f2;border:1px solid #22ff8859;border-radius:20px;padding:16px;text-align:center;font-weight:900;font-size:14px;letter-spacing:2px;color:#e2e8f0}
.relogio span{display:block;font-size:46px;font-weight:900;color:#22ff88;letter-spacing:5px;margin-top:4px;text-shadow:0 0 18px #22ff8873}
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
#sucesso{display:none;position:fixed;inset:0;background:#000000cc;z-index:20;align-items:center;justify-content:center;padding:24px}
.caixaSucesso{background:#0f172a;border:1px solid #22ff8866;border-radius:28px;padding:34px 24px;text-align:center;box-shadow:0 0 34px #22ff8844;max-width:400px;width:100%}
.caixaSucesso .check{font-size:64px}
.caixaSucesso h2{margin:10px 0 6px;font-size:28px}
.caixaSucesso p{color:#cbd5e1;font-weight:700;line-height:1.5;margin:0}
#carregando{display:none;position:fixed;inset:0;background:#070b14f2;z-index:50;align-items:center;justify-content:center;flex-direction:column;
