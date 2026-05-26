const tracks=[{n:"Midnight Dreams",a:"Synthwave Radio",dur:"3:42",fav:true},{n:"Neon Lights",a:"Retro FM",dur:"4:15",fav:false},{n:"Digital Rain",a:"Cyber Beats",dur:"3:58",fav:true},{n:"Starlight",a:"Ambient Mix",dur:"5:20",fav:false},{n:"Electric Soul",a:"Future Bass",dur:"3:33",fav:true},{n:"Moonrise",a:"Chill Hop",dur:"4:01",fav:false},{n:"Code Runner",a:"Electro Mix",dur:"3:15",fav:true},{n:"Deep Focus",a:"Lo-Fi Beats",dur:"4:48",fav:false}];
document.getElementById("playlist").innerHTML=tracks.map(t=>`<div class="item-card" style="display:flex;align-items:center;gap:12px;margin-bottom:6px;padding:12px"><span style="font-size:1.2rem">🎵</span><div style="flex:1"><strong style="font-size:.85rem">${t.n}</strong><div style="color:var(--muted);font-size:.75rem">${t.a}</div></div><span style="color:var(--muted);font-size:.8rem">${t.dur}</span><span style="cursor:pointer">${t.fav?"❤️":"🤍"}</span></div>`).join("");
let playing=false;function togglePlay(){playing=!playing;document.getElementById("playBtn").textContent=playing?"⏸ Pause":"▶ Play"}
const vc=document.getElementById("vizCanvas"),vctx=vc.getContext("2d");
const fc=document.getElementById("freqCanvas"),fctx=fc.getContext("2d");fc.width=400;fc.height=200;
function animate(){vctx.fillStyle="#111827";vctx.fillRect(0,0,800,200);
for(let i=0;i<64;i++){const h=playing?Math.random()*150+20:Math.random()*20+5;const gradient=vctx.createLinearGradient(0,200-h,0,200);gradient.addColorStop(0,"#a855f7");gradient.addColorStop(1,"#3b82f6");vctx.fillStyle=gradient;vctx.fillRect(i*12.5+2,200-h,10,h)}
fctx.fillStyle="#111827";fctx.fillRect(0,0,400,200);
for(let i=0;i<32;i++){const h=playing?Math.random()*120+10:Math.random()*10+2;fctx.fillStyle="#ec4899";fctx.fillRect(i*12.5+2,200-h,10,h)}
requestAnimationFrame(animate)}
animate();
