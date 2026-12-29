export default {
  async fetch() {
    return new Response(`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ</title>
<style>
*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 50% 0,#0c2a4d,#020617 65%);color:#e0f2fe;font-family:Arial,sans-serif;text-align:center;min-height:100vh}
header{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #155e75;background:#020617cc}
.logo{font-size:26px;font-weight:900;letter-spacing:3px;color:#22d3ee;text-shadow:0 0 14px #0891b2}
.logo span{color:#f97316}
.avatar{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#0ea5e9,#1e3a8a);border:2px solid #22d3ee;display:flex;align-items:center;justify-content:center;font-size:20px}
#hud{display:flex;gap:8px;padding:10px;max-width:560px;margin:auto}
.card{flex:1;background:#082f49aa;border:1px solid #155e75;border-radius:12px;padding:8px 4px;font-size:13px}
.bar{height:8px;background:#0f172a;border-radius:6px;overflow:hidden;margin-top:5px}
.bar div{height:100%;background:linear-gradient(90deg,#facc15,#f97316)}
#players{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;padding:2px 8px 10px}
.p{display:flex;align-items:center;gap:5px;padding:5px 10px 5px 5px;border:1px solid;border-radius:20px;font-size:13px;background:#020617aa}
.p i{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px}
#mapwrap{position:relative;max-width:560px;margin:0 10px;border:1px solid #0891b2;border-radius:16px;overflow:hidden;background:#0a3a5f;box-shadow:0 0 24px #0891b255}
@media(min-width:580px){#mapwrap{margin:auto}}
#mapwrap img{width:100%;display:block;opacity:.85;filter:invert(75%) sepia(60%) saturate(300%) hue-rotate(170deg) brightness(1.05)}
.pin{position:absolute;transform:translate(-50%,-50%);width:27px;height:27px;border-radius:50%;border:2px solid white;color:white;font-weight:900;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px #000a;font-size:13px;z-index:2}
.pin small{position:absolute;top:28px;font-size:9px;font-weight:bold;color:#fff;text-shadow:0 1px 3px #000,0 0 4px #000;white-space:nowrap}
#msg{min-height:42px;padding:12px 18px 2px;color:#bae6fd;font-size:15px}
button{background:linear-gradient(180deg,#fb923c,#ea580c);color:white;border:0;border-radius:14px;padding:15px 34px;font-size:18px;font-weight:900;margin:8px 0 22px;box-shadow:0 4px 18px #ea580c66;cursor:pointer}
</style></head><body>
<header><div class="avatar">🪖</div><div class="logo">WAR<span>Z</span></div><div style="font-size:20px">⚙️</div></header>
<div id="hud"></div>
<div id="players"></div>
<div id="mapwrap">
<img src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg">
<div id="pins"></div>
</div>
<div id="msg">Aperte Nova batalha e toque num território inimigo no mapa.</div>
<button onclick="newGame()">⚔️ Nova batalha · 10⚡</button>
<script>
const names=["Você","Rafa","Bia","Leo","Gabi"];
const faces=["🪖","😎","👩","🧢","🌸"];
const colors=["#0ea5e9","#f97316","#22c55e","#a855f7","#ef4444"];
const lands=[
["Canadá",15,24],["EUA",19,40],["Brasil",33,63],["Am. Sul",26,80],
["Europa",47,27],["África",51,59],["Oriente",59,41],["Rússia",69,19],
["Índia",66,52],["China",77,41],["Japão",88,36],["Oceania",86,76]];
let owner=[],troops=[],energy=+localStorage.energy||100,xp=+localStorage.xp||0,playing=false;
const ranks=["Soldado","Cabo","Sargento","Tenente","Capitão","Major","Coronel","General"];
function rank(){return ranks[Math.min(ranks.length-1,Math.floor(xp/100))]}
function save(){localStorage.energy=energy;localStorage.xp=xp}
function msg(t){document.getElementById("msg").innerText=t}
function draw(){
 document.getElementById("hud").innerHTML=
 '<div class="card">⚡ Energia '+energy+'/100<div class="bar"><div style="width:'+energy+'%"></div></div></div>'+
 '<div class="card">🎖️ '+rank()+'<br>XP '+xp+'</div>'+
 '<div class="card">🌎 Territórios<br><b>'+owner.filter(o=>o==0).length+'/12</b></div>';
 document.getElementById("players").innerHTML=names.map((n,i)=>
  '<div class="p" style="border-color:'+colors[i]+'"><i style="background:'+colors[i]+'">'+faces[i]+'</i>'+n+" · "+owner.filter(o=>o==i).length+"</div>").join("");
 document.getElementById("pins").innerHTML=lands.map((l,i)=>
  '<div class="pin" onclick="attack('+i+')" style="left:'+l[1]+'%;top:'+l[2]+'%;background:'+colors[owner[i]]+'">'+troops[i]+'<small>'+l[0]+'</small></div>').join("");
}
function newGame(){
 if(energy<10){msg("Sem energia. Volte depois ou vire VIP.");return}
 energy-=10;playing=true;
 owner=lands.map((_,i)=>i%5);troops=lands.map(()=>3);
 save();draw();msg("Batalha começou! Toque num pino inimigo no mapa.");
}
function attack(i){
 if(!playing){msg("Aperte Nova batalha primeiro.");return}
 if(owner[i]==0){msg(lands[i][0]+" já é seu, com "+troops[i]+" tropas.");return}
 let mine=Math.max(...troops.filter((_,j)=>owner[j]==0));
 let a=1+Math.floor(Math.random()*6)+Math.floor(mine/3);
 let d=1+Math.floor(Math.random()*6)+Math.floor(troops[i]/3);
 if(a>d){owner[i]=0;troops[i]=2;xp+=20;msg("⚔️ Você tomou "+lands[i][0]+"! Dado "+a+" x "+d+" · +20 XP")}
 else{troops[i]++;msg("🛡️ "+names[owner[i]]+" defendeu "+lands[i][0]+". Dado "+a+" x "+d)}
 save();draw();if(!check())setTimeout(bot,800);
}
function bot(){
 let enemies=owner.map((o,i)=>o!=0?i:-1).filter(i=>i>=0);
 let mine=owner.map((o,i)=>o==0?i:-1).filter(i=>i>=0);
 if(!enemies.length||!mine.length)return;
 let target=mine[Math.floor(Math.random()*mine.length)];
 let from=enemies[Math.floor(Math.random()*enemies.length)];
 if(Math.random()<0.45){owner[target]=owner[from];troops[target]=2;msg("🚨 "+names[owner[target]]+" tomou "+lands[target][0]+" de você!")}
 else msg(names[owner[from]]+" tentou atacar e falhou.");
 draw();check();
}
function check(){
 let mine=owner.filter(o=>o==0).length;
 if(mine==lands.length){playing=false;xp+=100;save();draw();msg("🏆 Você dominou o mundo! +100 XP");return true}
 if(mine==0){playing=false;draw();msg("Você perdeu todos os territórios. Tente outra batalha.");return true}
 return false;
}
owner=lands.map((_,i)=>i%5);troops=lands.map(()=>3);draw();
</script></body></html>`,{headers:{"content-type":"text/html;charset=utf-8"}});
  }
}
