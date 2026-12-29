export default {
  async fetch() {
    return new Response(`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ</title>
<script src="https://cdn.jsdelivr.net/npm/d3@7"></script>
<script src="https://cdn.jsdelivr.net/npm/topojson-client@3"></script>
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
#mapwrap{max-width:560px;margin:0 10px;border:1px solid #0891b2;border-radius:16px;overflow:hidden;background:#06283f;box-shadow:0 0 24px #0891b255}
@media(min-width:580px){#mapwrap{margin:auto}}
svg{width:100%;display:block}
.land{fill:#14532d;fill:#155e75;stroke:#38bdf8;stroke-width:.4}
.terr{stroke:#fff;stroke-width:1.2;cursor:pointer}
.badge{fill:#020617;stroke:#fff;stroke-width:1.5}
.tnum{fill:#fff;font-size:15px;font-weight:900;text-anchor:middle;pointer-events:none}
.tname{fill:#fff;font-size:11px;font-weight:bold;text-anchor:middle;paint-order:stroke;stroke:#000;stroke-width:3px;pointer-events:none}
#msg{min-height:42px;padding:12px 18px 2px;color:#bae6fd;font-size:15px}
button{background:linear-gradient(180deg,#fb923c,#ea580c);color:white;border:0;border-radius:14px;padding:15px 34px;font-size:18px;font-weight:900;margin:8px 0 22px;box-shadow:0 4px 18px #ea580c66;cursor:pointer}
</style></head><body>
<header><div class="avatar">🪖</div><div class="logo">WAR<span>Z</span></div><div style="font-size:20px">⚙️</div></header>
<div id="hud"></div>
<div id="players"></div>
<div id="mapwrap"><svg id="map" viewBox="0 0 1000 520"></svg></div>
<div id="msg">Carregando mapa...</div>
<button onclick="newGame()">⚔️ Nova batalha · 10⚡</button>
<script>
const names=["Você","Rafa","Bia","Leo","Gabi"];
const faces=["🪖","😎","👩","🧢","🌸"];
const colors=["#0284c7","#ea580c","#16a34a","#9333ea","#dc2626"];
const lands=[
["Canadá","124",-106,57],["EUA","840",-98,39],["Brasil","076",-52,-10],["Argentina","032",-64,-35],
["França","250",2,47],["Nigéria","566",8,10],["Arábia","682",45,24],["Rússia","643",95,62],
["Índia","356",79,22],["China","156",105,35],["Japão","392",138,38],["Austrália","036",134,-25]];
let owner=[],troops=[],energy=+localStorage.energy||100,xp=+localStorage.xp||0,playing=false,paths={},proj;
const ranks=["Soldado","Cabo","Sargento","Tenente","Capitão","Major","Coronel","General"];
function rank(){return ranks[Math.min(ranks.length-1,Math.floor(xp/100))]}
function save(){localStorage.energy=energy;localStorage.xp=xp}
function msg(t){document.getElementById("msg").innerText=t}
async function loadMap(){
 const world=await (await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")).json();
 const countries=topojson.feature(world,world.objects.countries).features;
 proj=d3.geoNaturalEarth1().fitSize([1000,520],{type:"Sphere"});
 const path=d3.geoPath(proj);
 const svg=d3.select("#map");
 svg.selectAll("path").data(countries).join("path")
  .attr("d",path)
  .attr("class",d=>lands.some(l=>l[1]==d.id)?"terr":"land")
  .attr("id",d=>"c"+d.id)
  .on("click",(e,d)=>{let i=lands.findIndex(l=>l[1]==d.id);if(i>=0)attack(i)});
 svg.append("g").attr("id","labels");
 owner=lands.map((_,i)=>i%5);troops=lands.map(()=>3);draw();
 msg("Aperte Nova batalha e toque num país inimigo no mapa.");
}
function draw(){
 document.getElementById("hud").innerHTML=
 '<div class="card">⚡ Energia '+energy+'/100<div class="bar"><div style="width:'+energy+'%"></div></div></div>'+
 '<div class="card">🎖️ '+rank()+'<br>XP '+xp+'</div>'+
 '<div class="card">🌎 Territórios<br><b>'+owner.filter(o=>o==0).length+'/12</b></div>';
 document.getElementById("players").innerHTML=names.map((n,i)=>
  '<div class="p" style="border-color:'+colors[i]+'"><i style="background:'+colors[i]+'">'+faces[i]+'</i>'+n+" · "+owner.filter(o=>o==i).length+"</div>").join("");
 lands.forEach((l,i)=>{let el=document.getElementById("c"+l[1]);if(el)el.setAttribute("fill",colors[owner[i]])});
 if(proj){
  let g=document.getElementById("labels");
  g.innerHTML=lands.map((l,i)=>{
   let p=proj([l[2],l[3]]);
   return '<circle class="badge" cx="'+p[0]+'" cy="'+p[1]+'" r="14"/>'+
   '<text class="tnum" x="'+p[0]+'" y="'+(p[1]+5)+'">'+troops[i]+'</text>'+
   '<text class="tname" x="'+p[0]+'" y="'+(p[1]+30)+'">'+l[0]+'</text>';
  }).join("");
 }
}
function newGame(){
 if(energy<10){msg("Sem energia. Volte depois ou vire VIP.");return}
 energy-=10;playing=true;
 owner=lands.map((_,i)=>i%5);troops=lands.map(()=>3);
 save();draw();msg("Batalha começou! Toque num país inimigo pra atacar.");
}
function attack(i){
 if(!playing){msg("Aperte Nova batalha primeiro.");return}
 if(owner[i]==0){msg(lands[i][0]+" já é seu, com "+troops[i]+" tropas.");return}
 let mine=Math.max(...troops.filter((_,j)=>owner[j]==0));
 let a=1+Math.floor(Math.random()*6)+Math.floor(mine/3);
 let d=1+Math.floor(Math.random()*6)+Math.floor(troops[i]/3);
 if(a>d){owner[i]=0;troops[i]=2;xp+=20;msg("⚔️ Você capturou "+lands[i][0]+"! Dado "+a+" x "+d+" · +20 XP")}
 else{troops[i]++;msg("🛡️ "+names[owner[i]]+" defendeu "+lands[i][0]+". Dado "+a+" x "+d)}
 save();draw();if(!check())setTimeout(bot,800);
}
function bot(){
 let enemies=owner.map((o,i)=>o!=0?i:-1).filter(i=>i>=0);
 let mine=owner.map((o,i)=>o==0?i:-1).filter(i=>i>=0);
 if(!enemies.length||!mine.length)return;
 let target=mine[Math.floor(Math.random()*mine.length)];
 let from=enemies[Math.floor(Math.random()*enemies.length)];
 if(Math.random()<0.45){owner[target]=owner[from];troops[target]=2;msg("🚨 "+names[owner[target]]+" capturou "+lands[target][0]+" de você!")}
 else msg(names[owner[from]]+" tentou atacar e falhou.");
 draw();check();
}
function check(){
 let mine=owner.filter(o=>o==0).length;
 if(mine==lands.length){playing=false;xp+=100;save();draw();msg("🏆 Você dominou o mundo! +100 XP");return true}
 if(mine==0){playing=false;draw();msg("Você perdeu todos os territórios. Tente outra batalha.");return true}
 return false;
}
loadMap();
</script></body></html>`,{headers:{"content-type":"text/html;charset=utf-8"}});
  }
}
