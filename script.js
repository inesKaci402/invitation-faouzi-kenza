// Couverture : particules + ouverture
(function(){var c=document.getElementById('cover');for(var i=0;i<16;i++){var p=document.createElement('span');p.className='pt';p.textContent=i%3?'✻':'✿';
p.style.left=(Math.random()*96)+'%';p.style.top=(30+Math.random()*70)+'%';p.style.fontSize=(12+Math.random()*14)+'px';p.style.animationDuration=(9+Math.random()*9)+'s';p.style.animationDelay=(-Math.random()*12)+'s';c.appendChild(p)}
var go=document.getElementById('go'),env=document.getElementById('env'),L=c.querySelector('.cc'),opened=false;
// Calcule les tailles de la lettre (dans l'enveloppe, puis plein écran)
function fit(){var H=L.offsetHeight,eh=env.offsetHeight,s=Math.min(.62,(eh-34)/H),fs=Math.min(1,(innerHeight-40)/H);
c.style.setProperty('--s',s.toFixed(3));c.style.setProperty('--fs',fs.toFixed(3));
c.style.setProperty('--rise',(-eh*.5).toFixed(1)+'px');c.style.setProperty('--end',(H*fs/2-eh/2+14).toFixed(1)+'px')}
fit();addEventListener('resize',function(){if(!opened)fit()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(!opened)fit()});
// Ouverture : sceau -> rabat -> lettre qui sort -> fondu vers l'invitation
go.onclick=function(){if(opened)return;opened=true;if(window.startMusic)startMusic();
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm){fit();c.classList.add('opening')}
var done=false;function finish(){if(done)return;done=true;c.classList.add('out');document.body.classList.remove('locked');scrollTo(0,0);setTimeout(function(){c.style.display='none'},1000)}
setTimeout(finish,calm?0:6500);
if(!calm)setTimeout(function(){c.style.cursor='pointer';c.addEventListener('click',finish)},2800)}})();
// Compte à rebours
var target=new Date(2026,11,24,14,0,0);
function tick(){var d=Math.max(0,target-new Date()),s=Math.floor(d/1000),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
document.querySelectorAll('#cd b').forEach(function(e,i){e.textContent=v[i]})}
tick();setInterval(tick,1000);
// Calendrier (décembre 2026 commence un mardi)
(function(){var hd='',g='';['Lu','Ma','Me','Je','Ve','Sa','Di'].forEach(function(x){hd+='<span>'+x+'</span>'});
g+='<span></span>';
for(var d=1;d<=31;d++)g+='<span'+(d===24?' class="on"':'')+'>'+d+'</span>';
document.getElementById('calh').innerHTML=hd;document.getElementById('cal').innerHTML=g})();
// Stockage local (par visiteur)
function ld(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
// Confirmation de présence + livre d'or (un seul formulaire)
var ch=null;document.querySelectorAll('.choice button').forEach(function(b){b.onclick=function(){ch=b.dataset.v;document.querySelectorAll('.choice button').forEach(function(x){x.classList.toggle('sel',x===b)})}});
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}
function draw(){var a=ld('wishes'),wl=document.getElementById('wl');if(!wl||!a.length)return;wl.innerHTML=a.map(function(w){return '<div class="wish"><b>'+esc(w.n)+'</b><br>'+esc(w.t)+'</div>'}).join('')}
draw();
// >>> Remplacez par VOTRE adresse e-mail : les réponses y seront envoyées <<<
var MAIL='ineskaci02@gmail.com';
var KEY='c8990208-d434-4c58-bb6c-54eaa68141ab';
document.getElementById('rf').addEventListener('submit',function(e){e.preventDefault();
var n=document.getElementById('rn'),t=document.getElementById('wt'),m=document.getElementById('rm'),bt=document.getElementById('rb');
if(!n.value.trim()||!ch){m.textContent='Merci d’indiquer votre nom et votre réponse.';return}
var name=n.value.trim(),msg=t.value.trim(),yes=ch==='yes',a=ld('rsvp');a.push({n:name,r:ch,t:msg});sv('rsvp',a);
if(msg){var w=ld('wishes');w.unshift({n:name,t:msg});sv('wishes',w);draw()}
bt.disabled=true;m.textContent='Envoi en cours…';
fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},
body:JSON.stringify({Nom:name,Reponse:yes?'Sera présent(e)':'Ne pourra pas venir',Message:msg||'(aucun message)',_subject:'Invitation mariage – '+name+' ('+(yes?'présent(e)':'absent(e)')+')',_template:'table',_captcha:'false'})})
.then(function(r){return r.json().catch(function(){return{}}).then(function(d){if(!r.ok&&!(d&&d.message))throw 'erreur '+r.status;return d})})
.then(function(d){if(d&&(d.success===false||d.success==='false'))throw (d.message||'refusé par le service');
m.textContent=yes?'Merci '+name+', nous avons hâte de vous voir ! ♡':'Merci '+name+', vous nous manquerez.';
n.value=t.value='';ch=null;document.querySelectorAll('.choice button').forEach(function(x){x.classList.remove('sel')})})
.catch(function(err){console.error('Envoi échoué :',err);var why=typeof err==='string'?err:(location.protocol==='file:'?'ouvrez l’invitation depuis un site en ligne, pas depuis le fichier':'connexion bloquée ou indisponible');m.textContent='L’envoi a échoué ('+why+'). Merci de réessayer.'})
.then(function(){bt.disabled=false})});
// Parallaxe douce des décorations
var ds=document.querySelectorAll('.d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function par(){if(rm)return;var h=innerHeight;ds.forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<-50||r.top>h+50)return;
var c=(r.top+r.height/2-h/2)*-.10;e.style.setProperty('--p',c.toFixed(1)+'px')})}
addEventListener('scroll',par,{passive:true});addEventListener('resize',par);par();
// Apparition
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rise').forEach(function(e){io.observe(e)});

// Galerie photo : coverflow 3D
(function(){var cf=document.getElementById('cf'),N=9,cur=0,sl=[],num=document.getElementById('cfn');
for(var i=0;i<N;i++){var d=document.createElement('div');d.className='cf-s';
d.innerHTML='<img src="images/photo'+(i+1)+'.jpg" alt="Photo '+(i+1)+'" draggable="false" onerror="this.remove()"><span class="ph script">'+(i+1)+'</span>';
(function(n){d.onclick=function(){go(n)}})(i);cf.appendChild(d);sl.push(d)}
function go(n){cur=(n+N)%N;draw()}
function draw(){sl.forEach(function(e,i){var o=i-cur;if(o>N/2)o-=N;if(o<-N/2)o+=N;var a=Math.abs(o);
e.style.transform='translateX(calc(-50% + '+(o*52)+'%)) rotateY('+(-o*38)+'deg) scale('+(a?0.86-0.04*Math.min(a,3):1)+')';
e.style.zIndex=20-a;e.style.opacity=a>3?0:(a?0.85-0.2*a:1);e.style.pointerEvents=a>3?'none':'auto'});
num.textContent=(cur+1)+' / '+N}
cf.querySelector('.prev').onclick=function(){go(cur-1)};cf.querySelector('.next').onclick=function(){go(cur+1)};
var x0=null;cf.addEventListener('pointerdown',function(e){x0=e.clientX});
addEventListener('pointerup',function(e){if(x0===null)return;var dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1))});
addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
draw()})();

// Musique : fichier music/chanson.mp3 si présent, sinon mélodie douce générée
(function(){var au=document.getElementById('bg'),btn=document.getElementById('mus'),AC=window.AudioContext||window.webkitAudioContext,ctx=null,timer=null,nt=0,st=0,mode='',playing=false;
var CH=[[261.63,329.63,392,523.25],[196,246.94,293.66,392],[220,261.63,329.63,440],[174.61,220,261.63,349.23]];
var ML=[[0,0,659.25,0,587.33,0,523.25,0],[0,0,587.33,0,493.88,0,587.33,0],[0,0,659.25,0,523.25,0,440,0],[0,0,523.25,0,587.33,0,523.25,0]];
var PAT=[0,1,2,3,2,1,2,3];
function note(f,t,d,g){var o=ctx.createOscillator(),o2=ctx.createOscillator(),v=ctx.createGain();o.type='sine';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;
var v2=ctx.createGain();v2.gain.value=.25;o.connect(v);o2.connect(v2);v2.connect(v);v.connect(ctx.destination);
v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.015);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
function sched(){while(nt<ctx.currentTime+1.2){var bar=Math.floor(st/8)%4,k=st%8,c=CH[bar];
if(k===0)note(c[0]/2,nt,3.2,.10);
note(c[PAT[k]],nt,1.6,.055);
if(ML[bar][k])note(ML[bar][k],nt,2.2,.07);
nt+=.46;st++}}
function synthStart(){if(!AC)return false;if(!ctx)ctx=new AC();ctx.resume();nt=ctx.currentTime+.1;clearInterval(timer);timer=setInterval(sched,250);sched();mode='synth';return true}
function ui(){btn.hidden=false;btn.classList.toggle('on',playing)}
window.startMusic=function(){var p;try{p=au.play()}catch(e){}
if(p&&p.then){p.then(function(){mode='file';playing=true;ui()}).catch(function(){playing=synthStart();ui()})}else{playing=synthStart();ui()}};
au.addEventListener('error',function(){if(!playing&&btn.hidden===false){}});
btn.onclick=function(){if(playing){if(mode==='file')au.pause();else{clearInterval(timer);ctx&&ctx.suspend()}playing=false}
else{if(mode==='file')au.play();else synthStart();playing=true}ui()};
document.addEventListener('visibilitychange',function(){if(document.hidden&&playing){if(mode==='file')au.pause();else{clearInterval(timer);ctx&&ctx.suspend()}playing=false;ui()}});
})();
