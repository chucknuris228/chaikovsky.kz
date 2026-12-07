var WA="77075455342",S=SND,rev=null;
/* soft piano voice: sum of decaying partials + room reverb */
function pn(f,v,when){if(!S.on)return;var A=S.ctx,t=A.currentTime+(when||0);[1,2,3,4.01].forEach(function(h,i){var o=A.createOscillator(),g=A.createGain();o.type=i?"sine":"triangle";o.frequency.value=f*h;var a=(v||.18)/(1+i*1.8);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.005);g.gain.exponentialRampToValueAtTime(a*.3,t+.3);g.gain.exponentialRampToValueAtTime(.0005,t+2.2-i*.3);o.connect(g);g.connect(S.out);if(rev)g.connect(rev);o.start(t);o.stop(t+2.3)})}
window.ambient=function(A,out){var c=A.createConvolver(),len=A.sampleRate*2.2,b=A.createBuffer(2,len,A.sampleRate);for(var ch=0;ch<2;ch++){var d=b.getChannelData(ch);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}c.buffer=b;var g=A.createGain();g.gain.value=.25;c.connect(g);g.connect(out);rev=c;
 var n=A.createBufferSource();n.buffer=S.noiseBuf(4);n.loop=true;var f=A.createBiquadFilter();f.type="lowpass";f.frequency.value=400;var ng=A.createGain();ng.gain.value=.018;n.connect(f);f.connect(ng);ng.connect(out);n.start()};
/* keyboard: 2 octaves from C4 */
var pianoEl=$("#piano"),whites=[0,2,4,5,7,9,11,12,14,16,17,19,21,23],blacks={1:0,3:1,6:3,8:4,10:5,13:7,15:8,18:10,20:11,22:12},keys={};
whites.forEach(function(s){var k=document.createElement("div");k.className="wk-k";k.dataset.s=s;pianoEl.appendChild(k);keys[s]=k});
Object.keys(blacks).forEach(function(s){var k=document.createElement("div");k.className="bk-k";k.dataset.s=s;k.style.left="calc(12px + "+((+blacks[s]+1)*(100/14))+"% - 2.1% - "+(((+blacks[s]+1)/14)*24)+"px)";pianoEl.appendChild(k);keys[s]=k});
var fr=function(semi){return 261.63*Math.pow(2,semi/12)};
/* Dance of the Sugar Plum Fairy (public domain), semitones from C4, simplified */
var mel=[[16,1],[19,1],[16,1],[15,1],[13,1],[13,1],[13,1],[12,1],[11,1],[11,1],[11,1],[10,1],[9,1],[7,1],[9,1],[11,1],[16,1],[19,1],[16,1],[15,1],[13,1],[13,1],[13,1],[12,1],[11,1],[11,1],[11,1],[10,1],[9,2]],mi=0,names=["До","До♯","Ре","Ре♯","Ми","Фа","Фа♯","Соль","Соль♯","Ля","Ля♯","Си"];
function press(){var m=mel[mi%mel.length],s=m[0],k=keys[s]||keys[s-12]||keys[whites[mi%whites.length]];mi++;pn(fr(s-12));if(k){k.classList.add("on");setTimeout(function(){k.classList.remove("on")},220)}
 $("#note").textContent=(mi%mel.length==0?T("Браво! 👏 Это был «Танец Феи Драже»","Браво! 👏 Бұл — «Драже перісінің биі» еді"):"♪ "+names[(s%12+12)%12]+" · "+mi+"/"+mel.length);if(mi%mel.length==0){[0,4,7,12].forEach(function(n,i){pn(fr(n),.12,i*.08)})}}
pianoEl.addEventListener("pointerdown",function(e){e.preventDefault();press()});
addEventListener("keydown",function(e){if(e.repeat||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key.length==1&&$("#top").getBoundingClientRect().bottom>0)press()});
setTimeout(function(){$("#top").classList.add("open")},500);
/* tonight's music */
function today(){var d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Almaty"})).getDay();$$(".day").forEach(function(x){var on=+x.dataset.d==d;x.classList.toggle("today",on);$(".live",x).textContent=T("СЕГОДНЯ","БҮГІН")})}today();window.onLang=today;
$$("#why button").forEach(function(b){b.onclick=function(){$$("#why button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");pn(fr(7),.1)}});$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу забронировать в кафе «Чайковский» 🎹","Повод: "+$("#why .on").dataset.v,"Дата: "+($("#d").value||"—")+", "+$("#t").value,"Гостей: "+$("#n").value]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
