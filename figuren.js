"use strict";
// ===== Figuren: eigene, erfundene Sportlerinnen und Sportler =====
const FIGUREN=[
 {n:"Leo",hf:"#ff1f45",m:1,ha:"#f2c09a",hd:"#d99c72",h:"#c9923f",h2:"#8f5f22",au:"#3f7fb5",fr:"tolle",bart:.16},
 {n:"Mila",hf:"#ff4fa8",m:0,ha:"#f6cba8",hd:"#dea37d",h:"#7a4322",h2:"#4f2811",au:"#4c7a45",fr:"lang"},
 {n:"Samir",hf:"#1f62ff",m:1,ha:"#b97748",hd:"#925830",h:"#1d1512",h2:"#000",au:"#4a2c17",fr:"locken",bart:.3},
 {n:"Nala",hf:"#8a3dff",m:0,ha:"#8c5533",hd:"#6b3d22",h:"#1b1210",h2:"#000",au:"#3b2413",fr:"zoepfe"},
 {n:"Rio",hf:"#14b86a",m:1,ha:"#e0a878",hd:"#ba8050",h:"#3a2317",h2:"#20120b",au:"#5a3a1c",fr:"dutt",bart:.22},
 {n:"Lena",hf:"#13b5d6",m:0,ha:"#f8d3b4",hd:"#e0ab86",h:"#edc566",h2:"#b98a2e",au:"#3d86a8",fr:"pferd"}];
const LADEN={
 mode:[["kappe","🧢","Cap",5,"kopf"],["brille","🕶️","Brille",10,"auge"],["band","🎽","Stirnband",12,"kopf"],["kette","📿","Kette",20,"hals"],["ohr","🐱","Katzen-Ohren",30,"kopf"],["neon","👟","Neon-Schuhe",25,"fuss"],["goldsch","👟","Sneaker",25,"fuss"],["mikro","🎤","Mikrofon",80,"hand"],["cape","🦸","Umhang",40,"rueck"],["schwarz","🖤","Schwarzer Hoodie",40,"trikot"],["blau","💙","Blauer Hoodie",35,"trikot"],["goldtr","💛","Gold-Hoodie",70,"trikot"],["fluegel","🪽","Flügel",80,"rueck"],["krone","👑","Krone",100,"kopf"]],
 spielzeug:[["jojo","🪀","Jojo",10],["teddy","🧸","Teddy",15],["auto","🏎️","Rennauto",25],["skate","🛹","Skateboard",30],["dino","🦖","Dino",40],["drohne","🚁","Heli",50],["robot","🤖","Roboter",60],["rakete","🚀","Rakete",80]],
 tricks:[["dreh","🌀","Drehung",10],["flieger","✈️","Flieger",15],["robo","🦾","Roboter-Tanz",20],["hampel","⭐","Hampelmann",25],["welle","🌊","Welle",30],["salto","🤸","Salto",50]]};
const NACH=["dreh","flieger","robo","hampel","welle"]; // Salto macht nur die Figur
const muenzen=()=>10*(S.goals+(S.bonus|0)-(S.aus|0))+(S.cr|0);
function strich(p,w,f){x.strokeStyle=f;x.lineWidth=w;x.lineCap="round";x.lineJoin="round";x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()}
function form(f,g){x.fillStyle=f;x.beginPath();g();x.fill()}
const oval=(a,b,c,d,r=0)=>x.ellipse(a,b,c,d,r,0,7);
/* o: f Figur, vorn, t Zeit, lauf 0..1, kick 0..1, jubel, trick, tz Trickzeit, an Accessoires, arme:[l,r] Winkel */
function figur(X,Y,s,o={}){
 const F=FIGUREN[o.f??S.figur]||FIGUREN[0],A=o.an||{},t=o.t||0,L=o.lauf||0,V=!!o.vorn,k=o.kick||0,sw=Math.sin(t*12)*L,W=F.m?20:16.5,ta=F.m?14.5:11.5,hu=F.m?14:14;
 const TR=o.tr||{schwarz:"#22222b",blau:"#1f62c9",goldtr:"#e8b000"}[A.trikot]||"#e3132b",TD=o.tr?"#0d4378":{schwarz:"#000",blau:"#123f86",goldtr:"#a87700"}[A.trikot]||"#a50a1d",HO=o.ho||"#fff",SCH=A.fuss?"#39ff6a":"#17131a";
 let arm=[-.28,.28],hoch=0,dr=0,sx=1,ne=(o.neig||0)-k*.12,bein=0;const z=o.tz||0,T=o.trick;
 if(o.jubel&&!T)arm=[-2.6,2.6];
 if(T==="dreh"){sx=Math.cos(z*7);arm=[-1.5,1.5]}if(T==="flieger"){arm=[-1.57,1.57];ne+=Math.sin(z*4)*.3}if(T==="robo"){const q=Math.floor(z*3)%4;arm=[[-1.57,.3],[-.2,1.57],[-1.57,1.57],[-2.8,.2]][q];ne+=[.08,-.08,0,.06][q]}
 if(T==="hampel"){const q=(1-Math.cos(z*7))/2;arm=[-.3-q*2.5,.3+q*2.5];bein=q*13;hoch=Math.abs(Math.sin(z*7))*10}if(T==="welle"){arm=[-1.5+Math.sin(z*6)*.8,1.5+Math.sin(z*6+1.6)*.8];ne+=Math.sin(z*6)*.06}
 let rot=0;if(T==="salto"){const q=Math.min(1,z/.85);rot=q*6.283;hoch=Math.sin(q*Math.PI)*70;arm=[-2.4,2.4]}
 if(o.arme)arm=o.arme;
 x.save();x.translate(X,Y);x.scale(s*.88,s*.88);form("#0004",()=>oval(0,2,25-hoch*.12,6.5));x.translate(0,-hoch-Math.abs(Math.cos(t*12))*5*L);x.translate(0,-78);x.rotate(rot+ne);x.scale(Math.abs(sx)<.12?.12:Math.abs(sx),1);x.translate(0,78);
 const vorn=T==="dreh"&&sx<0?!V:V,haarS=Math.sin(t*(L?12:2))*(L?4:1.5);
 const cape=()=>{if(A.rueck==="cape")form("#7a1fd0",()=>{const b=Math.sin(t*7)*5*(L+.25);x.moveTo(-W+4,-110);x.lineTo(W-4,-110);x.quadraticCurveTo(W+9+b,-70,W+12+b,-30);x.quadraticCurveTo(b,-22+Math.abs(b),-W-12+b,-30);x.quadraticCurveTo(-W-9+b,-70,-W+4,-110)});if(A.rueck==="fluegel")for(const q of[-1,1])for(let i=0;i<4;i++)form(i%2?"#e8f4ff":"#fff",()=>oval(q*(25+i*5),-108+i*13,21-i*3,6.5,q*(-.75+i*.28+Math.sin(t*6)*.12)))};
 const langHaar=()=>{if(F.fr==="lang")form(F.h2,()=>{x.moveTo(-13,-138);x.bezierCurveTo(-24,-122,-19+haarS,-104,-20+haarS,-84);x.quadraticCurveTo(haarS,-77,20+haarS,-84);x.bezierCurveTo(19+haarS,-104,24,-122,13,-138)});if(F.fr==="zoepfe")for(const q of[-1,1])for(let i=0;i<6;i++)form(i%2?F.h:"#3a2620",()=>oval(q*(13+i*.8)+haarS*i*.2,-122+i*8,4.6-i*.3,5));if(F.fr==="pferd")form(F.h2,()=>{const b=haarS*2.4;x.moveTo(-6,-146);x.bezierCurveTo(-20+b,-148,-24+b,-112,-9+b,-90);x.bezierCurveTo(2+b,-104,8,-128,7,-146)})};
 if(vorn){cape();langHaar()}
 // Beine
 for(const q of[-1,1]){const v=q<0?sw:(k?0:-sw),kx=q*(7.5+bein*.5),st=q>0?k:0,up=Math.max(0,v),ky=-38-up*9-st*7,fx=kx+q*bein*.6+st*17,fy=-5-up*20-st*13;strich([q*7,-70,kx+st*9,ky],F.m?12:10.5,F.ha);strich([q*7+3,-68,kx+st*9+3,ky],3.5,F.hd+"88");strich([kx+st*9,ky+3,fx,fy],F.m?10:9,"#fff");strich([kx+st*9-3,ky+6,kx+st*9+3,ky+6],3,TR);form(SCH,()=>{x.roundRect(fx-6,fy-3,vorn?12:12,9,4);if(st)x.roundRect(fx,fy-5,14,8,4)});form("#fff9",()=>x.rect(fx-4,fy+4.5,8,1.6))}
 // Hose
 form(HO,()=>{x.moveTo(-ta-1,-80);x.lineTo(ta+1,-80);x.lineTo(hu+2,F.m?-50:-55);x.lineTo(1.5,F.m?-51:-56);x.lineTo(0,-60);x.lineTo(-1.5,F.m?-51:-56);x.lineTo(-hu-2,F.m?-50:-55)});form("#00000014",()=>x.rect(4,-78,9,24));strich([hu,-76,hu+1.5,F.m?-52:-57],2.4,TR);
 // Rumpf
 const rumpf=()=>{x.moveTo(-6,-116);x.lineTo(6,-116);x.quadraticCurveTo(W-2,-114,W,-106);x.quadraticCurveTo(W-1,-94,ta,-88);x.lineTo(ta+1.5,-75);x.quadraticCurveTo(0,-72,-ta-1.5,-75);x.lineTo(-ta,-88);x.quadraticCurveTo(-W+1,-94,-W,-106);x.quadraticCurveTo(-W+2,-114,-6,-116)};
 const g=x.createLinearGradient(-W,0,W,0);g.addColorStop(0,TR);g.addColorStop(.6,TR);g.addColorStop(1,TD);form(g,rumpf);x.save();x.beginPath();rumpf();x.clip();x.fillStyle="#ffffff2e";x.fillRect(-W,-116,5,44);x.fillStyle="#fff";x.fillRect(-W,-77.5,W*2,2);x.restore();
 // Arme
 for(const q of[-1,1]){let a=arm[q<0?0:1]+(L&&!T?-q*sw*.45*0:0);const sch=[q*(W-3.5),-107],e=[sch[0]+Math.sin(a)*17,sch[1]+Math.cos(a)*17-(L&&!T&&!o.arme?0:0)];let b=a*(T==="robo"?1.02:1.08);if(L&&!T&&!o.arme){b=a+q*.5-q*sw*.9;e[1]+=q*sw*4}const h=[e[0]+Math.sin(b)*17,e[1]+Math.cos(b)*17-(L&&!T&&!o.arme?8+q*sw*7:0)];strich([...sch,...e,...h],F.m?7.8:6.2,F.ha);strich([...sch,sch[0]+(e[0]-sch[0])*.72,sch[1]+(e[1]-sch[1])*.72],F.m?11:9,q>0?TD:TR);form(o.hs||F.ha,()=>x.arc(h[0],h[1],o.hs?8.5:F.m?4.8:4,0,7))}
 if(o.nr&&!vorn){x.fillStyle="#fff";x.font="italic 900 24px Barlow Condensed,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(o.nr,0,-94)}if(vorn){form("#fff",()=>x.arc(7,-103,2.6,0,7));if(o.nr){x.fillStyle="#fff";x.font="italic 900 13px Barlow Condensed,sans-serif";x.textAlign="center";x.fillText(o.nr,0,-88)}}
 // Kopf
 strich([0,-114,0,-121],F.m?9.5:7.5,F.hd);if(vorn&&A.hals){x.strokeStyle="#ffcf2e";x.lineWidth=2.4;x.beginPath();x.arc(0,-114,8.5,.25,2.9);x.stroke();form("#ffcf2e",()=>x.arc(0,-104,3.2,0,7))}
 const K=-133;for(const q of[-1,1])form(F.hd,()=>oval(q*11.3,K+1,2.2,3.6));
 form(F.ha,()=>{x.moveTo(-11,K-5);x.bezierCurveTo(-11.5,K+6,F.m?-8.5:-7,K+13,0,K+15);x.bezierCurveTo(F.m?8.5:7,K+13,11.5,K+6,11,K-5);x.bezierCurveTo(10,K-17,-10,K-17,-11,K-5)});
 if(vorn){
  if(F.bart){x.globalAlpha*=F.bart*2.2;form(F.h2==="#000"?"#1d1512":F.h2,()=>{x.moveTo(-10.8,K+1);x.bezierCurveTo(-10,K+9,-7,K+13.5,0,K+15);x.bezierCurveTo(7,K+13.5,10,K+9,10.8,K+1);x.bezierCurveTo(7,K+6,4,K+5,0,K+5);x.bezierCurveTo(-4,K+5,-7,K+6,-10.8,K+1)});x.globalAlpha/=F.bart*2.2}
  const zu=(t%3.7)<.12;for(const q of[-1,1]){strich([q*2.6,K-5.6,q*5,K-6.9,q*7.7,K-5.6],F.m?1.7:1.2,F.h2==="#000"?"#1d1512":F.h2);if(zu)strich([q*3,K-1.6,q*7,K-1.6],1.2,"#3a2018");else{form("#fff",()=>oval(q*5,K-1.8,2.8,1.9));form(F.au,()=>x.arc(q*5,K-1.8,1.7,0,7));form("#111",()=>x.arc(q*5,K-1.8,.85,0,7));form("#fff",()=>x.arc(q*5+.6,K-2.4,.5,0,7));strich([q*2.3,K-2.6,q*5,K-4,q*7.9,K-2.7],F.m?.8:1.3,"#2a1712")}}
  strich([.4,K-1,1.6,K+3.6,-.6,K+4.1],1,F.hd);form("#fff",()=>{x.moveTo(-4.3,K+7);x.quadraticCurveTo(0,K+(o.angst?13:11),4.3,K+7)});strich([-4.6,K+6.8,0,K+7.6,4.6,K+6.8],1.1,"#a5473f");form("#ff6b5a22",()=>{oval(-7,K+3.4,2.6,1.8);oval(7,K+3.4,2.6,1.8)})}
 // Haare
 const vorne=()=>{x.moveTo(-11.8,K);x.bezierCurveTo(-14,K-15,-6,K-19,1,K-18.5);x.bezierCurveTo(9,K-19,14,K-13,11.8,K)};
 if(!vorn){form(F.h,()=>{x.moveTo(-11.8,K+1);x.bezierCurveTo(-15,K-17,-5,K-19,0,K-18.5);x.bezierCurveTo(5,K-19,15,K-17,11.8,K+1);x.quadraticCurveTo(7,K+(F.m?9:12),0,K+(F.m?9:12));x.quadraticCurveTo(-7,K+(F.m?9:12),-11.8,K+1)});if(F.fr==="lang"||F.fr==="pferd"||F.fr==="zoepfe"){const sp=F.h2;F.h2=F.h;langHaar();F.h2=sp}}
 else form(F.h,()=>{vorne();if(F.fr==="lang"||F.fr==="pferd"){x.bezierCurveTo(10,K-8,6,K-11,2,K-12);x.bezierCurveTo(-4,K-10,-9,K-6,-11.8,K)}else{x.lineTo(10.6,K-5);x.quadraticCurveTo(5,K-10,0,K-10);x.quadraticCurveTo(-6,K-10,-10.6,K-5)}});
 if(F.fr==="tolle")form(F.h,()=>{x.moveTo(-10.5,K-9);x.bezierCurveTo(-13,K-22,2,K-26,10,K-20);x.bezierCurveTo(15,K-15,11,K-10,9,K-9);x.bezierCurveTo(3,K-13,-4,K-13,-10.5,K-9)});if(F.fr==="tolle"&&vorn)strich([-6,K-13,1,K-19,8,K-17],1.3,"#e8b968");
 if(F.fr==="locken")for(let i=0;i<9;i++)form(i%2?F.h:"#30221c",()=>x.arc(-11.5+i*2.9,K-11-Math.sin(i/8*3.14)*7.5,4.6,0,7));if(F.fr==="dutt")form(F.h,()=>x.arc(0,K-20,5.6,0,7));if(F.fr==="lang"&&vorn)strich([-8,K-10,-2,K-15,6,K-13],1.3,"#a9683c");
 if(F.fr==="pferd"){strich([-5,K-15,5,K-15],3,TR)}
 if(!vorn)cape();
 // Accessoires am Kopf
 if(A.auge&&vorn){for(const q of[-1,1])form("#14141c",()=>x.roundRect(q*5.3-4.6,K-5.2,9.2,6.6,2.6));strich([-11,K-3.5,11,K-3.5],1.5,"#14141c");strich([-7.5,K-3.8,-5.4,K-3.8],1,"#fff9")}
 if(A.kopf==="kappe"){form("#1f62c9",()=>{x.moveTo(-13,K-8);x.bezierCurveTo(-13,K-25,13,K-25,13,K-8)});if(vorn)form("#123f86",()=>oval(0,K-8,14,3.6));form("#fff",()=>x.arc(0,K-15,3,0,7))}
 if(A.kopf==="band"){strich([-11.8,K-9,0,K-10.5,11.8,K-9],4.6,"#fff");strich([-11.8,K-9,0,K-10.5,11.8,K-9],1.5,"#e3132b")}
 if(A.kopf==="ohr"){x.strokeStyle="#22222b";x.lineWidth=3.6;x.beginPath();x.arc(0,K-4,15.5,3.3,6.12);x.stroke();for(const q of[-1,1])form("#ffd400",()=>x.roundRect(q*13.5-3.5,K-6,7,12,3))}
 if(A.kopf==="krone"){form("#ffcf2e",()=>{x.moveTo(-12,K-12);x.lineTo(-14,K-27);x.lineTo(-6.5,K-20);x.lineTo(0,K-30);x.lineTo(6.5,K-20);x.lineTo(14,K-27);x.lineTo(12,K-12)});for(const q of[-7,0,7])form(q?"#1f62c9":"#e3132b",()=>x.arc(q,K-15.5,1.9,0,7))}
 x.restore()}
// Spielzeug läuft mit
function spielzeugMal(X,Y,t,s=1){const g=LADEN.spielzeug.find(k=>k[0]===S.toy);if(!g)return;const fl=["drohne","rakete"].includes(g[0]);x.save();x.font=36*s*u+"px sans-serif";x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle="#000";const y=Y-(fl?96*u+Math.sin(t*3)*9*u:Math.abs(Math.sin(t*6))*8*u);x.translate(X,y);if(g[0]==="jojo")x.translate(0,-Math.abs(Math.sin(t*4))*34*u);x.rotate(Math.sin(t*5)*.09);x.fillText(g[1],0,0);x.restore()}
// Der Clown: frech, bunt, ein bisschen gruselig, tut aber niemandem weh
function clownMal(X,Y,s,t,slip){x.save();x.translate(X,Y);x.scale(s,s);form("#0004",()=>oval(0,2,34,8));if(slip>0){x.translate(0,-22);x.rotate(-Math.min(1,slip*2)*1.45)}const sw=Math.sin(t*11);x.translate(0,-Math.abs(Math.cos(t*11))*7);
 for(const q of[-1,1]){const v=q*sw;strich([q*9,-46,q*11,-24-Math.max(0,v)*9,q*12,-6-Math.max(0,v)*16],14,q<0?"#7a1fd0":"#ff8a1f");form("#e3132b",()=>oval(q*15,-2-Math.max(0,v)*16,15,7))}
 for(const q of[-1,1]){const hx=q*(48+sw*4),hy=-104+q*sw*10;strich([q*20,-88,q*40,-84,hx,hy],12,q<0?"#ff8a1f":"#7a1fd0");form("#fff",()=>x.arc(hx,hy-3,9,0,7));for(let i=-1;i<2;i++)strich([hx,hy-4,hx+i*8,hy-18],5,"#fff")}
 form("#7a1fd0",()=>x.roundRect(-27,-100,54,60,20));form("#ff8a1f",()=>{x.roundRect(0,-100,27,60,[0,20,20,0])});for(let i=0;i<3;i++)form(["#ffd400","#39c46a","#e3132b"][i],()=>x.arc(0,-88+i*17,5.5,0,7));
 for(let i=0;i<9;i++)form(i%2?"#ffd400":"#fff",()=>oval(-28+i*7,-101+Math.abs(i-4)*-.6,7,9));
 for(const q of[-1,1])for(let i=0;i<5;i++)form(i%2?"#28a052":"#39c46a",()=>x.arc(q*(27+Math.sin(i*2)*5),-148+i*9+Math.sin(t*9+i)*1.5,12,0,7));
 form("#fdf6ee",()=>oval(0,-130,26,28));form("#39c46a",()=>{x.moveTo(-9,-155);x.quadraticCurveTo(0,-182+sw*3,9,-155)});
 for(const q of[-1,1]){form(q<0?"#1f62c9":"#e36bd0",()=>{x.moveTo(q*10,-156);x.lineTo(q*19,-136);x.lineTo(q*10,-116);x.lineTo(q*2,-136)});form("#fff",()=>x.arc(q*10,-137,q<0?8:6.5,0,7));form("#111",()=>x.arc(q*10+Math.sin(t*5)*2,-136+Math.cos(t*7+q)*2,3,0,7));strich([q*4,-152,q*17,-149-q*4],2.6,"#1c1114")}
 form("#e3132b",()=>oval(0,-119,19,11));form("#2c0710",()=>{x.moveTo(-15,-122);x.quadraticCurveTo(0,-119,15,-122);x.quadraticCurveTo(11,-108,0,-107);x.quadraticCurveTo(-11,-108,-15,-122)});for(let i=-2;i<3;i++)form("#fff",()=>x.roundRect(i*5-2.2,-121,4.4,5,2));
 form("#ff2a2a",()=>x.arc(0,-129,7.5,0,7));form("#fff",()=>x.arc(-2.5,-131.5,2,0,7));x.restore()}
