function crc32(bytes){
  let table=crc32.t;
  if(!table){table=crc32.t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;table[n]=c>>>0}}
  let c=0xFFFFFFFF;
  for(const b of bytes)c=table[(c^b)&255]^(c>>>8);
  return (c^0xFFFFFFFF)>>>0;
}
function chunk(type,data){
  const out=new Uint8Array(12+data.length),v=new DataView(out.buffer);
  v.setUint32(0,data.length);
  for(let i=0;i<4;i++)out[4+i]=type.charCodeAt(i);
  out.set(data,8);
  v.setUint32(8+data.length,crc32(out.subarray(4,8+data.length)));
  return out;
}
function makeIcon(size){
  const raw=new Uint8Array(size*(1+size*3));
  let p=0;
  const seg=(x,y,x1,y1,x2,y2)=>{
    const dx=x2-x1,dy=y2-y1;
    let t=((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy);
    t=Math.max(0,Math.min(1,t));
    const px=x1+t*dx,py=y1+t*dy;
    return Math.hypot(x-px,y-py);
  };
  for(let y=0;y<size;y++){
    raw[p++]=0;
    for(let x=0;x<size;x++){
      const u=x/size,v=y/size;
      let r=2,g=132,b=199;
      const d=Math.min(
        seg(u,v,.18,.25,.34,.75),
        seg(u,v,.34,.75,.5,.42),
        seg(u,v,.5,.42,.66,.75),
        seg(u,v,.66,.75,.82,.25)
      );
      if(d<.055){r=255;g=255;b=255}
      raw[p++]=r;raw[p++]=g;raw[p++]=b;
    }
  }
  let adlerA=1,adlerB=0;
  for(const byte of raw){adlerA=(adlerA+byte)%65521;adlerB=(adlerB+adlerA)%65521}
  const blocks=[];
  for(let i=0;i<raw.length;i+=65535)blocks.push(raw.subarray(i,i+65535));
  const idat=new Uint8Array(2+blocks.length*5+raw.length+4);
  let q=0;idat[q++]=0x78;idat[q++]=0x01;
  blocks.forEach((block,i)=>{
    idat[q++]=i===blocks.length-1?1:0;
    idat[q++]=block.length&255;idat[q++]=(block.length>>8)&255;
    const n=(~block.length)&0xFFFF;
    idat[q++]=n&255;idat[q++]=(n>>8)&255;
    idat.set(block,q);q+=block.length;
  });
  new DataView(idat.buffer).setUint32(q,((adlerB<<16)|adlerA)>>>0);
  const ihdr=new Uint8Array(13),iv=new DataView(ihdr.buffer);
  iv.setUint32(0,size);iv.setUint32(4,size);
  ihdr[8]=8;ihdr[9]=2;
  const parts=[
    new Uint8Array([STRIPPED binary array with 8 items]),
    chunk("IHDR",ihdr),chunk("IDAT",idat),chunk("IEND",new Uint8Array(0))
  ];
  const png=new Uint8Array(parts.reduce((s,a)=>s+a.length,0));
  let o=0;for(const part of parts){png.set(part,o);o+=part.length}
  return png;
}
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
    if (url.pathname === "/icon-192.png" || url.pathname === "/icon-512.png") {
      const size = url.pathname.includes("512") ? 512 : 192;
      return new Response(makeIcon(size), { headers: { "content-type": "image/png" } });
    }
    if (url.pathname === "/manifest.webmanifest") {
      return new Response(JSON.stringify({
        name: "WARZ", short_name: "WARZ", id: "/", start_url: "/", scope: "/",
        display: "standalone", background_color: "#020617", theme_color: "#020617",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      }), { headers: { "content-type": "application/manifest+json" } });
    }
    if (url.pathname === "/sw.js") {
      return new Response(
        "self.addEventListener('install',e=>{self.skipWaiting()});self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request))})",
        { headers: { "content-type": "application/javascript" } }
      );
    }
    return new Response(`<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>WARZ</title>
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icon-192.png">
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
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptInstall=e});
document.getElementById("install").onclick=async()=>{
  if(promptInstall){
    promptInstall.prompt();
    const r=await promptInstall.userChoice;
    document.getElementById("msg").innerText=r.outcome==="accepted"?"Pronto! Procura o WARZ na sua tela inicial.":"Cancelou? Toca de novo quando quiser.";
    promptInstall=null;
  }else{
    document.getElementById("msg").innerText="Fecha essa aba, abre o site de novo e espera uns segundinhos antes de tocar.";
  }
};
window.addEventListener("appinstalled",()=>{
  document.getElementById("msg").innerText="Instalado! Já tá na sua tela inicial 🎉";
});
</script></body></html>`,{headers:{"content-type":"text/html;charset=utf-8"}});
  }
}
