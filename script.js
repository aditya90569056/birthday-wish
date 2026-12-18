var FRIEND="Aishwarya";           // her name
var PHOTOS=['meme_sticker%20cat.jpg','img5.jpg','img2.jpg','img%204.jpg','download.jpg'];
['nm','nm2','nm3'].forEach(function(i){document.getElementById(i).textContent=FRIEND});
document.title="Happy Birthday, "+FRIEND+"!";

var sk=["#ffe0cc","#f6c9a8","#e8b48c","#c68a63","#ffd9bf"],hr=["#3b2a2a","#7a3b1e","#c0561f","#e8b04a","#ff8fbf","#6b4be0"];
function av(i){var s=sk[i%5],h=hr[(i*3+1)%6],lg=i%3!==1,e=i%2?'<path d="M40 62q6-7 12 0M68 62q6-7 12 0" stroke="#4a2a3a" stroke-width="3" fill="none" stroke-linecap="round"/>':'<circle cx="46" cy="62" r="5" fill="#3a2230"/><circle cx="74" cy="62" r="5" fill="#3a2230"/>';
return '<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="'+['#ffe3f0','#f3e6ff','#e3f4ff','#fff0d9','#e6ffef'][i%5]+'"/>'+(lg?'<path d="M18 52Q14 104 30 108L90 108Q106 104 102 52Q100 10 60 10Q20 10 18 52Z" fill="'+h+'"/>':'<circle cx="60" cy="48" r="44" fill="'+h+'"/>')+'<path d="M30 120Q34 98 60 98Q86 98 90 120Z" fill="#ff9ecb"/><rect x="52" y="86" width="16" height="16" fill="'+s+'"/><ellipse cx="60" cy="64" rx="34" ry="36" fill="'+s+'"/><path d="M22 56Q26 18 60 18Q94 18 98 56Q80 34 60 38Q40 34 22 56Z" fill="'+h+'"/>'+e+'<ellipse cx="38" cy="76" rx="7" ry="4.5" fill="#ff9ab8" opacity=".6"/><ellipse cx="82" cy="76" rx="7" ry="4.5" fill="#ff9ab8" opacity=".6"/><path d="M52 79q8 8 16 0" stroke="#c2456f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M78 24l14-8v18z M78 24l-14-8v18z" fill="#ff5c9d"/></svg>'}
function pic(i){return PHOTOS.length?'<img alt="" src="'+PHOTOS[i%PHOTOS.length]+'">':av(i)}
var lab=document.getElementById('lab'),N=PHOTOS.length,cur=0;
for(var i=0;i<N;i++){var w=document.createElement('div');w.style.cssText='position:absolute;inset:0';w.innerHTML=pic(i);w.firstChild.className=i?'':'on';lab.appendChild(w)}
setInterval(function(){var k=lab.children;k[cur].firstChild.classList.remove('on');cur=(cur+1)%N;k[cur].firstChild.classList.add('on')},2600);
var audio=document.getElementById('birthdayAudio'),playButton=document.getElementById('musicPlay'),pauseButton=document.getElementById('musicPause'),status=document.getElementById('musicStatus');
var disc=document.querySelector('.disc'),arm=document.querySelector('.arm');
function syncMusic(){var playing=!audio.paused;disc.classList.toggle('is-playing',playing);arm.classList.toggle('is-playing',playing);playButton.disabled=playing;pauseButton.disabled=!playing;status.textContent=playing?'Now playing your birthday song ♡':'Music paused';}
playButton.addEventListener('click',function(){audio.play().then(syncMusic).catch(function(){status.textContent='Could not play the song. Check that the audio file is in this folder.'})});
pauseButton.addEventListener('click',function(){audio.pause()});
audio.addEventListener('play',syncMusic);audio.addEventListener('pause',syncMusic);audio.addEventListener('ended',syncMusic);
var t=document.getElementById('trk'),h='';for(var r=0;r<2;r++)for(var j=0;j<8;j++)h+='<div class="pol">'+pic(j)+'</div>';t.innerHTML=h;
document.getElementById('sd').onclick=function(){document.getElementById('bloom').scrollIntoView({behavior:'smooth'})};

// Floating photo memories, scattered differently on each visit.
var cloud=document.getElementById('memoryCloud');
PHOTOS.forEach(function(src,i){
 var card=document.createElement('figure');card.className='memory-photo';
 var img=document.createElement('img');img.src=src;img.alt='Birthday memory '+(i+1);card.appendChild(img);
 var caption=document.createElement('figcaption');caption.textContent=['♡','little joy','so lovely','♡','sweet days'][i];card.appendChild(caption);
 card.style.setProperty('--x',(3+Math.random()*62)+'%');
 card.style.setProperty('--y',(Math.random()*48)+'%');
 card.style.setProperty('--tilt',((Math.random()*14)-7)+'deg');
 card.style.setProperty('--delay',(-Math.random()*5)+'s');cloud.appendChild(card);
});

var modal=document.getElementById('videoModal'),video=document.getElementById('birthdayVideo'),help=document.getElementById('videoHelp');
document.getElementById('magicBtn').onclick=function(){
 modal.hidden=false;document.body.classList.add('video-open');
 video.play().catch(function(){help.hidden=false;});
};
function closeVideo(){video.pause();video.currentTime=0;modal.hidden=true;document.body.classList.remove('video-open');}
document.getElementById('videoClose').onclick=closeVideo;
modal.addEventListener('click',function(e){if(e.target===modal)closeVideo()});
addEventListener('keydown',function(e){if(e.key==='Escape'&&!modal.hidden)closeVideo()});
video.addEventListener('error',function(){help.hidden=false});

// flower
var NS='http://www.w3.org/2000/svg',head=document.getElementById('head'),pet=[];
function mk(n,a,rx,ry,cy,fill,stroke){var e=document.createElementNS(NS,'ellipse');e.setAttribute('cx',0);e.setAttribute('cy',cy);e.setAttribute('rx',rx);e.setAttribute('ry',ry);e.setAttribute('fill',fill);e.setAttribute('stroke',stroke);e.setAttribute('stroke-width',1.5);head.appendChild(e);pet.push({e:e,a:a,ring:n});}
var i;for(i=0;i<10;i++)mk(0,i*36,22,52,-52,'#ff8fbf','#ff6fa8');
for(i=0;i<8;i++)mk(1,i*45+22,17,38,-38,'#ffb3d4','#ff8fbf');
for(i=0;i<6;i++)mk(2,i*60,12,24,-24,'#ffd6e8','#ffb3d4');
var c=document.createElementNS(NS,'circle');c.setAttribute('r',20);c.setAttribute('fill','#ffd86b');c.setAttribute('stroke','#f4b942');c.setAttribute('stroke-width',3);head.appendChild(c);
var stem=document.getElementById('stem'),L=stem.getTotalLength();stem.style.strokeDasharray=L;
function seg(p,a,b){return Math.max(0,Math.min(1,(p-a)/(b-a)))}
function ez(x){return 1-Math.pow(1-x,3)}
var sec=document.getElementById('bloom'),bt=document.getElementById('bt');
function upd(){var r=sec.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));
 stem.style.strokeDashoffset=L*(1-ez(seg(p,0,.3)));
 var l=ez(seg(p,.2,.42)),pt=stem.getPointAtLength(L*.55),pt2=stem.getPointAtLength(L*.35);
 document.getElementById('lf1').setAttribute('transform','translate('+pt.x+' '+pt.y+') rotate(-20) scale('+l+')');
 document.getElementById('lf2').setAttribute('transform','translate('+pt2.x+' '+pt2.y+') rotate(20) scale('+l+')');
 var hd=stem.getPointAtLength(L);var hs=ez(seg(p,.36,.5));
 head.setAttribute('transform','translate('+hd.x+' '+hd.y+') scale('+(.35+.65*hs)*(hs>0?1:0)+')');
 pet.forEach(function(q){var s=ez(seg(p,.38+q.ring*.14,.68+q.ring*.14)),op=q.ring==0?.35:.15,sp=(1-s)*(-35);q.e.setAttribute('transform','rotate('+(q.a+sp)+') scale('+(.15+.85*s)+')');q.e.style.opacity=s>0?1:0});
 c.setAttribute('transform','scale('+ez(seg(p,.8,.95))+')');
 bt.classList.toggle('show',p>.92)}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
var st=document.getElementById('stick'),pe=['🌸','🌷','💮','🌼'];
for(var k=0;k<9;k++){var f=document.createElement('span');f.className='fp';f.textContent=pe[k%4];f.style.left=(k*11+2)+'%';f.style.animationDelay=(-k*1.3)+'s';f.style.animationDuration=(8+k%4*2)+'s';st.appendChild(f)}
