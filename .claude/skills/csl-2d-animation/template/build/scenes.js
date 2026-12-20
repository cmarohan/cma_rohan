/* CSL Part 1 - scene timeline. All times in seconds from the voice-over. */
const T = gsap.timeline({paused:true});
const CUES = []; window.CUES = CUES;
const cue = (t,n,v=0.6)=>CUES.push({t:+t.toFixed(3),n,v});
const $ = s=>document.querySelector(s);
const $$ = s=>[...document.querySelectorAll(s)];
const GOLD='#F2B33D', NAVY='#0B1F3A';
const rnd=(()=>{let s=7;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646}})();

/* ---------- icons ---------- */
const ICON = {
 check:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#22A06B"/><path d="M27 52 L43 68 L74 33" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 checkw:`<svg viewBox="0 0 100 100"><path d="M18 52 L40 74 L84 26" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 calendar:`<svg viewBox="0 0 100 100"><rect x="8" y="14" width="84" height="78" rx="12" fill="#fff" stroke="#0B1F3A" stroke-width="6"/><path d="M8 40V26a12 12 0 0 1 12-12h60a12 12 0 0 1 12 12v14z" fill="#E5484D"/><rect x="26" y="4" width="9" height="22" rx="4" fill="#0B1F3A"/><rect x="65" y="4" width="9" height="22" rx="4" fill="#0B1F3A"/><g fill="#C9D2E0"><rect x="20" y="50" width="14" height="12" rx="3"/><rect x="43" y="50" width="14" height="12" rx="3"/><rect x="66" y="50" width="14" height="12" rx="3"/><rect x="20" y="70" width="14" height="12" rx="3"/><rect x="43" y="70" width="14" height="12" rx="3"/></g><rect x="66" y="70" width="14" height="12" rx="3" fill="#F2B33D"/></svg>`,
 hourglass:`<svg viewBox="0 0 100 100"><path d="M24 8h52M24 92h52" stroke="#0B1F3A" stroke-width="9" stroke-linecap="round"/><path d="M30 8c0 30 20 32 20 42S30 62 30 92M70 8c0 30-20 32-20 42s20 12 20 42" fill="none" stroke="#0B1F3A" stroke-width="7" stroke-linecap="round"/><path d="M36 20c6 10 10 12 14 12s8-2 14-12z" fill="#F2B33D"/><path d="M40 86c4-10 7-14 10-14s6 4 10 14z" fill="#F2B33D"/></svg>`,
 pencil:`<svg viewBox="0 0 100 100"><g transform="rotate(45 50 50)"><rect x="39" y="2" width="22" height="74" rx="3" fill="#F2B33D"/><rect x="39" y="2" width="22" height="13" rx="3" fill="#E5484D"/><rect x="39" y="15" width="22" height="7" fill="#C9D2E0"/><polygon points="39,76 61,76 50,98" fill="#F5D6A8"/><polygon points="46,89 54,89 50,98" fill="#0B1F3A"/></g></svg>`,
 pencilg:`<svg viewBox="0 0 100 100"><g transform="rotate(45 50 50)"><rect x="36" y="0" width="28" height="78" rx="4" fill="#F2B33D"/><polygon points="36,78 64,78 50,100" fill="#F5D6A8"/></g></svg>`,
 stop:`<svg viewBox="0 0 100 100"><polygon points="30,3 70,3 97,30 97,70 70,97 30,97 3,70 3,30" fill="#E5484D" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><text x="50" y="63" font-size="27" font-weight="800" text-anchor="middle" fill="#fff" font-family="P">STOP</text></svg>`,
 clip:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#F2B33D"/><rect x="27" y="22" width="46" height="60" rx="7" fill="#fff"/><rect x="39" y="15" width="22" height="14" rx="5" fill="#0B1F3A"/><g fill="#0B1F3A"><rect x="35" y="42" width="30" height="5" rx="2"/><rect x="35" y="54" width="30" height="5" rx="2"/><rect x="35" y="66" width="20" height="5" rx="2"/></g></svg>`,
 num1:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#F2B33D" stroke="#fff" stroke-width="6"/><text x="50" y="72" font-size="64" font-weight="800" text-anchor="middle" fill="#0B1F3A" font-family="P">1</text></svg>`,
 flag:`<svg viewBox="0 0 100 100"><rect x="18" y="4" width="6" height="94" rx="3" fill="#fff"/><path class="fl" d="M24 8 H88 L74 30 L88 52 H24Z" fill="#22A06B"/><circle cx="21" cy="4" r="6" fill="#F2B33D"/></svg>`,
 inst:`<svg viewBox="0 0 100 100"><polygon points="50,6 94,32 6,32" fill="#F2B33D"/><g fill="#fff"><rect x="16" y="38" width="12" height="42"/><rect x="38" y="38" width="12" height="42"/><rect x="60" y="38" width="12" height="42"/><rect x="78" y="38" width="8" height="42"/></g><rect x="8" y="82" width="84" height="10" rx="3" fill="#fff"/></svg>`,
 sun:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="22" fill="#0B1F3A"/><g stroke="#0B1F3A" stroke-width="8" stroke-linecap="round"><path d="M50 8v14M50 78v14M8 50h14M78 50h14M20 20l10 10M70 70l10 10M80 20L70 30M30 70L20 80"/></g></svg>`,
 bell:`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#E5484D"/><path d="M50 22c-12 0-20 9-20 21v12l-7 9h54l-7-9V43c0-12-8-21-20-21z" fill="#fff"/><circle cx="50" cy="75" r="7" fill="#fff"/></svg>`,
 brief:`<svg viewBox="0 0 100 100"><rect x="8" y="28" width="84" height="60" rx="10" fill="#0B1F3A"/><path d="M34 28v-8a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v8" fill="none" stroke="#0B1F3A" stroke-width="7"/><rect x="42" y="50" width="16" height="14" rx="3" fill="#F2B33D"/></svg>`,
 plane:`<svg viewBox="0 0 100 100"><path d="M4 48 L96 6 L64 94 L46 62Z" fill="#fff"/><path d="M96 6 L46 62 L42 84 L64 94Z" fill="#C9D2E0"/><path d="M96 6 L46 62" stroke="#F2B33D" stroke-width="5" stroke-linecap="round"/></svg>`,
 phonew:`<svg viewBox="0 0 24 24"><path fill="#fff" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`,
 phoneg:`<svg viewBox="0 0 24 24"><path fill="#F2B33D" d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`
};
$$('[data-icon]').forEach(e=>{e.innerHTML=ICON[e.dataset.icon]});

/* ---------- people (flat 2D characters) ---------- */
function person(el,kind){
  const f = kind==='recruiter';
  const skin = f?'#E0A97F':'#CF9467', shade = f?'#C98F63':'#B77C50';
  const hair = '#17171F', blazer = f?'#33465E':'#2F5CB8', lap = f?'#27384D':'#244A94';
  const back = f?`<path d="M80 150C58 250 76 292 112 286L188 286C224 292 242 250 220 150Z" fill="${hair}"/>`:'';
  const hairTop = f
   ? `<path d="M90 146C84 84 118 64 152 64C192 64 218 92 210 146C200 112 182 96 152 96C122 96 100 112 90 146Z" fill="${hair}"/>`
   : `<path d="M90 142C84 76 122 60 154 62C194 64 214 92 208 142C202 118 190 104 168 100C140 108 108 104 90 142Z" fill="${hair}"/>`;
  const mk = (cls,brows,mouth,extra='')=>`<g class="${cls}" style="visibility:hidden">${brows}${mouth}${extra}</g>`;
  const B = (a,b)=>`<path d="${a}" fill="none" stroke="${hair}" stroke-width="7" stroke-linecap="round"/><path d="${b}" fill="none" stroke="${hair}" stroke-width="7" stroke-linecap="round"/>`;
  const lip = f?'#C23B4A':'#7A3B2A';
  const M = d=>`<path d="${d}" fill="none" stroke="${lip}" stroke-width="7" stroke-linecap="round"/>`;
  el.innerHTML = `<svg viewBox="0 0 300 340" width="100%" height="100%">
   ${back}
   <path d="M8 340C8 262 70 238 150 238C230 238 292 262 292 340Z" fill="${blazer}"/>
   <rect x="128" y="196" width="44" height="54" rx="16" fill="${shade}"/>
   <path d="M108 238L150 306L192 238Z" fill="#fff"/>
   <path d="M108 238L150 308L122 340L60 340Z" fill="${lap}"/><path d="M192 238L150 308L178 340L240 340Z" fill="${lap}"/>
   ${f?'':'<path d="M142 268L158 268L164 330L150 342L136 330Z" fill="#F2B33D"/>'}
   <ellipse cx="150" cy="150" rx="58" ry="66" fill="${skin}"/>
   <circle cx="93" cy="156" r="12" fill="${skin}"/><circle cx="207" cy="156" r="12" fill="${skin}"/>
   ${f?'<circle cx="93" cy="172" r="5" fill="#F2B33D"/><circle cx="207" cy="172" r="5" fill="#F2B33D"/>':''}
   ${hairTop}
   <path d="M150 156Q158 174 146 177" fill="none" stroke="${shade}" stroke-width="5" stroke-linecap="round"/>
   <g class="eyes"><ellipse cx="127" cy="150" rx="8" ry="9" fill="${hair}"/><ellipse cx="173" cy="150" rx="8" ry="9" fill="${hair}"/><circle cx="130" cy="146" r="2.6" fill="#fff"/><circle cx="176" cy="146" r="2.6" fill="#fff"/></g>
   ${mk('e-happy',B('M108 130Q126 120 144 128','M156 128Q174 120 192 130'),M('M126 186Q150 212 174 186'))}
   ${mk('e-calm',B('M108 130Q126 124 144 128','M156 128Q174 124 192 130'),M('M130 192Q150 202 170 192'))}
   ${mk('e-think',B('M108 130Q126 124 144 130','M156 116Q176 106 194 118'),M('M134 194L166 190'))}
   ${mk('e-worry',B('M108 138L144 124','M156 124L192 138'),M('M130 200Q150 184 170 200'),`<path class="sweat" d="M222 96q-12 18-12 28a12 12 0 0 0 24 0q0-10-12-28z" fill="#9CD3F5" stroke="#fff" stroke-width="3"/>`)}
  </svg>`;
}
const setExpr=(el,name,t)=>{ ['happy','calm','think','worry'].forEach(n=>T.set(el.querySelector('.e-'+n),{autoAlpha:n===name?1:0},t)); };
function blink(el,times){ times.forEach(t=>T.fromTo(el.querySelector('.eyes'),{scaleY:1},{scaleY:.08,duration:.07,yoyo:true,repeat:1,transformOrigin:'50% 50%',ease:'none'},t)); }
person($('#stu1'),'student'); person($('#stu7'),'student'); person($('#stu10'),'student');
person($('#rec8'),'recruiter'); person($('#rec9'),'recruiter'); person($('#rec12'),'recruiter');
['rec8','rec9','rec12'].forEach(id=>setExpr($('#'+id),'calm',0));

/* ---------- helpers ---------- */
const pop=(sel,t,o={})=>T.fromTo(sel,{autoAlpha:0,scale:o.from??.6,y:o.y??0,x:o.x??0},{autoAlpha:1,scale:1,y:0,x:0,duration:o.d??.45,ease:o.ease??'back.out(1.7)'},t);
const slide=(sel,t,o={})=>T.fromTo(sel,{autoAlpha:0,x:o.x??-90,y:o.y??0},{autoAlpha:1,x:0,y:0,duration:o.d??.5,ease:'power3.out'},t);
const out=(sel,t,d=.25)=>T.to(sel,{autoAlpha:0,duration:d,ease:'power2.in'},t);
function sceneTL(id,s,e,last){
  const sc=$('#'+id);
  T.fromTo(sc,{autoAlpha:0,x:70},{autoAlpha:1,x:0,duration:.4,ease:'power3.out'},Math.max(0,s-.06));
  T.fromTo(sc.querySelector('.cam'),{scale:1},{scale:1.045,duration:e-s+.4,ease:'none'},s);
  if(!last) T.to(sc,{autoAlpha:0,x:-70,duration:.28,ease:'power2.in'},e);
  if(s>0) cue(s-.05,'whoosh_fast',.32);
}
function wave(sel,n,w,h,color,t0,dur,gap=6,minS=.22){
  const el=$(sel); const bw=(w-(n-1)*gap)/n;
  for(let i=0;i<n;i++){
    const b=document.createElement('div'); b.className='bar';
    b.style.cssText=`left:${i*(bw+gap)}px;top:0;width:${bw}px;height:${h}px;background:${color};border-radius:${bw/2}px;transform-origin:50% 50%;visibility:hidden`;
    el.appendChild(b);
    const d=.16+rnd()*.2, reps=Math.max(1,Math.floor(dur/d)-1);
    T.set(b,{autoAlpha:1},t0);
    T.fromTo(b,{scaleY:minS+rnd()*.3},{scaleY:.55+rnd()*.45,duration:d,repeat:reps,yoyo:true,ease:'sine.inOut'},t0);
    T.set(b,{autoAlpha:0},t0+dur);
  }
}
function revealWords(sel,a,b,fixfn){
  const el=$(sel);
  WORDS.filter(w=>w.s>=a&&w.s<b).forEach(w=>{
    const sp=document.createElement('span'); sp.textContent=w.w+' '; sp.style.cssText='display:inline-block;margin-right:.28em;visibility:hidden';
    el.appendChild(sp); T.fromTo(sp,{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:.16,ease:'power2.out'},w.s-.02);
  });
}

/* ---------- background dots (gold dot-trail motif) ---------- */
(function(){const c=$('#dots');for(let i=0;i<18;i++){const d=document.createElement('div');d.className='dot';const s=6+rnd()*16;d.style.cssText=`left:${rnd()*1900}px;top:${rnd()*1080}px;width:${s}px;height:${s}px;opacity:${.12+rnd()*.3}`;c.appendChild(d);T.to(d,{y:-140-rnd()*160,x:(rnd()-.5)*80,duration:68,ease:'none'},0);}})();

/* ---------- captions ---------- */
(function(){const c=$('#caps');CAPS.forEach(ch=>{const d=document.createElement('div');d.className='cap';
  ch.w.forEach(w=>{const s=document.createElement('span');s.textContent=w.t;d.appendChild(s);});
  c.appendChild(d);T.set(d,{autoAlpha:1},ch.s);T.set(d,{autoAlpha:0},ch.e);
  [...d.children].forEach((s,i)=>{const w=ch.w[i];T.set(s,{color:GOLD},w.s);T.set(s,{color:'#fff'},Math.min(w.e,ch.e)+.0);});
});})();

/* ====================== S1 ====================== */
sceneTL('s1',0,7.5);
['#s1a','#s1b'].forEach(s=>$(s).style.display='inline-block');
T.fromTo('#s1circ',{scale:.55,autoAlpha:0},{scale:1,autoAlpha:1,duration:.75,ease:'back.out(1.4)'},.05);
T.fromTo('#stu1',{y:170},{y:0,duration:.8,ease:'power3.out'},.12);
setExpr($('#stu1'),'happy',0); blink($('#stu1'),[1.9,4.4,6.2]);
slide('#s1k',.06,{x:-60});
T.fromTo('#s1a',{autoAlpha:0,scale:1.35,x:-20},{autoAlpha:1,scale:1,x:0,duration:.35,ease:'power3.out',transformOrigin:'0 60%'},.94); cue(.94,'impact_soft',.5);
T.fromTo('#s1b',{autoAlpha:0,scale:1.35,x:-20},{autoAlpha:1,scale:1,x:0,duration:.35,ease:'power3.out',transformOrigin:'0 60%'},1.48); cue(1.48,'impact_soft',.5);
T.fromTo('#s1hl',{scaleX:0,transformOrigin:'0 50%'},{scaleX:1,duration:.5,ease:'power2.out'},1.55);
T.set('#s1b',{color:NAVY},0);
pop('#s1check',1.9,{from:.3,d:.55,ease:'back.out(2.2)'}); cue(1.9,'check',.5);
slide('#s1q1',2.86,{x:-120}); cue(2.86,'pop',.5);
setExpr($('#stu1'),'think',2.86);
pop('#s1dots',2.9,{from:.2,d:.3}); pop('#s1bub',3.2,{from:.4,d:.5,x:-30}); cue(3.2,'pop2',.5);
slide('#s1q2',4.06,{x:-140,d:.55}); cue(4.06,'swish',.5);
T.fromTo('#s1hg',{rotate:0},{rotate:180,duration:.9,ease:'power2.inOut'},6.5);
T.fromTo('#s1cal',{scale:1},{scale:1.18,duration:.25,yoyo:true,repeat:1,ease:'power2.out'},7.04); cue(7.04,'tick',.5);

/* ====================== S2 ====================== */
sceneTL('s2',7.7,13.3);
(function(){const c=$('#s2lines');for(let i=0;i<8;i++){const b=document.createElement('div');b.className='bar';const w=380+rnd()*160;b.style.cssText=`left:50px;top:${150+i*66}px;width:${w}px;height:22px;background:#C9D2E0;transform-origin:0 50%`;c.appendChild(b);
  T.fromTo(b,{scaleX:0},{scaleX:1,duration:.26,ease:'none'},8.5+i*.2);}})();
pop('#s2paper',7.76,{from:.8,d:.55,y:60}); cue(7.8,'paper_slide',.5);
slide('#s2c1',8.1,{x:-60,d:.45});
(function(){ // pencil path: tip positions down the lines
  const P=$('#s2pencil'); const tip=(x,y)=>({left:x-52,top:y-248});
  let t=8.5; T.set(P,{autoAlpha:0},0); T.set(P,{autoAlpha:1},8.4);
  for(let i=0;i<8;i++){ T.fromTo(P,{x:0},{x:0,duration:.01},t); T.to(P,{left:520+(i%2?-60:40),top:290+i*60,duration:.2,ease:'none'},t); t+=.2; }
  T.to(P,{autoAlpha:0,duration:.2},10.35);
})();
cue(8.5,'marker',.35);
pop('#s2stop',10.9,{from:2.1,d:.4,ease:'power3.out'}); cue(10.96,'stamp',.7);
T.fromTo('#s2stop',{rotate:-8},{rotate:0,duration:.5,ease:'elastic.out(1,.5)'},10.9);
slide('#s2st',11.2,{y:30,x:0});
pop('#s2c2',11.8,{from:.7,d:.5}); cue(11.8,'pop',.55);
T.set('#s2ring',{autoAlpha:0},0);T.fromTo('#s2ring',{autoAlpha:.9,scale:.35},{autoAlpha:0,scale:1.05,duration:.9,ease:'power2.out',immediateRender:false},11.9);
T.to('#s2paper',{scale:1.06,rotate:-2,duration:.5,ease:'power2.out'},11.8);
T.to('#s2stop',{opacity:.35,duration:.4},12.2); T.to('#s2st',{opacity:.35,duration:.4},12.2);

/* ====================== S3 ====================== */
sceneTL('s3',13.3,16.2);
pop('#s3card',13.38,{from:.85,d:.5,y:50}); cue(13.4,'paper_slide',.45);
pop('#s3icon',13.78,{from:.4,d:.55}); cue(13.78,'pop',.5);
slide('#s3t1',13.9,{x:-70,d:.5});
pop('#s3left',14.52,{from:.5,d:.4}); cue(14.52,'pop2',.5);
pop('#s3bar',14.6,{from:.9,d:.3});
T.fromTo('#s3fill',{scaleX:.3},{scaleX:1,duration:.8,ease:'power2.inOut'},15.08); cue(15.08,'swish',.45);
T.to('#s3left',{backgroundColor:'#22A06B',duration:.25},15.5); T.set('#s3left',{innerHTML:'Done'},15.5);
pop('#s3badge',15.64,{from:2,d:.45,ease:'power3.out'}); cue(15.64,'stamp',.6);
pop('#s3fin',15.34,{from:.7,d:.5});

/* ====================== S4 ====================== */
sceneTL('s4',16.2,25.05);
T.fromTo('#s4n',{autoAlpha:0,scale:2,x:-40},{autoAlpha:1,scale:1,x:0,duration:.45,ease:'power3.out',transformOrigin:'0 50%'},16.86); cue(16.86,'impact',.6);
slide('#s4m',17.26,{x:-50,d:.4}); slide('#s4m2',17.58,{x:-50,d:.4}); cue(17.3,'pop',.4);
pop('#s4ex',18.46,{from:.5,d:.45}); cue(18.46,'pop2',.5);
T.to('#s4ex',{opacity:.55,duration:.3},19.9);
T.fromTo('#s4bar',{autoAlpha:0,scaleX:.2},{autoAlpha:1,scaleX:1,duration:.4,ease:'power2.out',transformOrigin:'0 50%'},19.7);
pop('#s4n1',20.02,{from:.3,d:.5,ease:'back.out(2)'}); cue(20.02,'check',.55);
slide('#s4l1',20.1,{y:20,x:0,d:.4});
T.fromTo('#s4bar2',{scaleX:0},{scaleX:.86,duration:1.35,ease:'power2.inOut'},20.15); cue(20.2,'swish',.4);
pop('#s4bf',20.9,{from:.6,d:.45}); cue(20.9,'pop',.5);
pop('#s4flag',21.58,{from:.3,d:.55,ease:'back.out(2)'}); cue(21.58,'impact_soft',.55);
slide('#s4l2',21.7,{y:20,x:0,d:.4});
pop('#s4g1',22.22,{from:.6,d:.4}); cue(22.22,'pop2',.5);
pop('#s4g2',23.26,{from:.6,d:.4}); cue(23.26,'pop2',.5);
T.fromTo('#s4flag .fl',{skewY:0},{skewY:8,duration:.25,yoyo:true,repeat:5,ease:'sine.inOut',transformOrigin:'0 50%'},24.46); cue(24.46,'ding',.4);

/* ====================== S5 ====================== */
sceneTL('s5',25.05,31.2);
pop('#s5card',25.16,{from:.85,d:.5,y:50}); cue(25.18,'paper_slide',.45);
slide('#s5r1',25.48,{x:-60,d:.5});
pop('#s5k1',26.72,{from:.3,d:.5,ease:'back.out(2)'}); cue(26.72,'check',.55);
slide('#s5r2',27.5,{x:-60,d:.5});
pop('#s5k2',28.32,{from:.3,d:.5,ease:'back.out(2)'}); cue(28.32,'check',.55);
T.fromTo('#s5badge',{autoAlpha:0,scale:2.2,rotate:-14},{autoAlpha:1,scale:1,rotate:-2,duration:.45,ease:'power3.out'},30.16); cue(30.16,'stamp',.75);
T.fromTo('#s5badge',{y:0},{y:-8,duration:.4,yoyo:true,repeat:1,ease:'sine.inOut'},30.7);

/* ====================== S6 ====================== */
sceneTL('s6',31.2,39.5);
(function(){const g=$('#s6grid');const wd=['M','T','W','T','F','S','S'];
  wd.forEach((d,i)=>{const e=document.createElement('div');e.className='t';e.style.cssText=`left:${30+i*100}px;top:150px;width:100px;text-align:center;font-size:42px;color:#7A869A;font-weight:700`;e.textContent=d;g.appendChild(e);});
  for(let n=1;n<=28;n++){const r=Math.floor((n-1)/7),c=(n-1)%7;const e=document.createElement('div');e.className='t n';e.id='d'+n;
    e.style.cssText=`left:${30+c*100}px;top:${220+r*135}px;width:100px;text-align:center;font-size:54px;font-weight:700;`+(n===5?'':'color:#34445E');e.textContent=n;g.appendChild(e);}
  const hl=document.createElement('div');hl.id='s6hl';hl.style.cssText=`position:absolute;left:${30+4*100+0}px;top:${220-8}px;width:100px;height:100px;border-radius:50%;background:${GOLD};box-shadow:0 10px 24px rgba(0,0,0,.3)`;g.insertBefore(hl,$('#d1'));
  const rg=document.createElement('div');rg.id='s6rg';rg.style.cssText=`position:absolute;left:${30+4*100-14}px;top:${220-22}px;width:128px;height:128px;border-radius:50%;border:8px solid #E5484D`;g.appendChild(rg);
})();
['s6grid'].forEach(()=>{});
T.fromTo('#s6q1',{autoAlpha:0,scale:.3,rotate:-20},{autoAlpha:1,scale:1,rotate:-6,duration:.5,ease:'back.out(2)'},31.88); cue(31.88,'pop',.5);
T.fromTo('#s6q2',{autoAlpha:0,scale:.3},{autoAlpha:.8,scale:1,rotate:10,duration:.5,ease:'back.out(2)'},32.2);
T.fromTo('#s6q3',{autoAlpha:0,scale:.3},{autoAlpha:.65,scale:1,rotate:-10,duration:.5,ease:'back.out(2)'},32.5);
T.to(['#s6q1','#s6q2','#s6q3'],{y:-18,duration:.5,yoyo:true,repeat:5,ease:'sine.inOut',stagger:.12},32.8);
pop('#s6c1',32.38,{from:.6,d:.45}); cue(32.38,'pop2',.5);
out('#s6q',33.9,.3);
T.fromTo('#s6b',{autoAlpha:0,y:40},{autoAlpha:1,y:0,duration:.5,ease:'power3.out'},34.06); cue(34.06,'swish',.45);
pop('#s6c2',34.44,{from:.6,d:.45});
T.fromTo('#s6cal',{autoAlpha:0,x:140,rotate:6},{autoAlpha:1,x:0,rotate:0,duration:.65,ease:'power3.out'},34.1); cue(34.2,'paper_slide',.5);
pop('#s6dec',35.28,{from:.6,d:.4}); cue(35.28,'pop',.5);
pop('#s6out',36.72,{from:.6,d:.4}); cue(36.72,'pop2',.5);
T.fromTo('#s6hl',{scale:0},{scale:1,duration:.45,ease:'back.out(2.4)'},37.3); cue(37.3,'impact_soft',.55);
T.fromTo('#s6rg',{autoAlpha:0,scale:1.8},{autoAlpha:1,scale:1,duration:.4,ease:'power3.out'},37.76); cue(37.76,'marker',.35);
T.to('#s6cal',{scale:1.04,duration:.6,ease:'power2.out'},38.3);

/* ====================== S7 ====================== */
sceneTL('s7',39.5,44.0);
slide('#s7k',39.58,{x:-60,d:.4});
T.fromTo('#s7t',{autoAlpha:0,scale:.7,x:-60},{autoAlpha:1,scale:1,x:0,duration:.5,ease:'back.out(1.6)',transformOrigin:'0 50%'},40.08); cue(40.08,'chime',.45);
pop('#s7circ',39.6,{from:.5,d:.6});
T.fromTo('#stu7',{y:150},{y:0,duration:.7,ease:'power3.out'},39.7);
setExpr($('#stu7'),'calm',0); setExpr($('#stu7'),'happy',40.08); blink($('#stu7'),[41.4,43.2]);
(function(){const c=$('#s7conf');const cols=[GOLD,'#fff','#2563EB','#22A06B',GOLD];
  for(let i=0;i<34;i++){const e=document.createElement('div');const s=14+rnd()*16;e.style.cssText=`position:absolute;left:410px;top:610px;width:${s}px;height:${s*(rnd()>.5?1:.45)}px;background:${cols[i%5]};border-radius:${rnd()>.6?'50%':'3px'};visibility:hidden`;c.appendChild(e);
    const a=rnd()*Math.PI*2,r=280+rnd()*340;
    T.fromTo(e,{autoAlpha:1,x:0,y:0,scale:.4,rotate:0},{x:Math.cos(a)*r,y:Math.sin(a)*r*.8-120,scale:1,rotate:(rnd()-.5)*720,duration:1.1,ease:'power3.out'},40.12);
    T.to(e,{autoAlpha:0,y:'+=260',duration:.8,ease:'power1.in'},40.8+rnd()*.3);}})(); cue(40.12,'pop',.4);
pop('#s7morn',40.92,{from:.5,d:.5,x:-50}); cue(40.92,'swish',.45);
T.fromTo('#s7phone',{autoAlpha:0,x:260,rotate:6},{autoAlpha:1,x:0,rotate:0,duration:.6,ease:'power3.out'},41.4);
pop('#s7msg',42.04,{from:.2,d:.5,y:40}); T.set('#s7msg',{transformOrigin:'0 100%'},0);
pop('#s7bell',42.3,{from:.2,d:.4,ease:'back.out(2.4)'}); cue(42.3,'notify',.55);
T.fromTo('#s7bell',{rotate:-18},{rotate:18,duration:.1,yoyo:true,repeat:5,ease:'sine.inOut'},42.65);
T.fromTo('#s7msg',{scale:1},{scale:1.04,duration:.3,yoyo:true,repeat:1},43.26);

/* ====================== S8 ====================== */
sceneTL('s8',44.0,46.8);
pop('#s8doc',44.1,{from:.7,d:.5,y:40}); cue(44.1,'paper_slide',.5);
(function(){const c=$('#s8lines');for(let i=0;i<8;i++){const b=document.createElement('div');b.className='bar';b.style.cssText=`left:46px;top:${200+i*52}px;width:${i%3==2?260:428}px;height:20px;background:#DCE3EE`;c.appendChild(b);}})();
(function(){const scr=$('#s8phone .scr');const lock=document.createElement('div');lock.id='s8lock';lock.style.cssText='position:absolute;inset:0;background:#050B16;border-radius:56px;z-index:5';scr.appendChild(lock);T.to(lock,{autoAlpha:0,duration:.15},46.1);})();
T.set('#s8plane',{autoAlpha:0},0);
T.fromTo('#s8phone',{autoAlpha:0,x:240},{autoAlpha:1,x:0,duration:.6,ease:'power3.out'},44.1);
T.fromTo('#s8plane',{autoAlpha:1,x:-20,y:0,scale:.8,rotate:-10},{x:420,duration:.9,ease:'power1.in'},44.62); cue(44.62,'whoosh',.5);
T.fromTo('#s8plane',{y:0},{keyframes:[{y:-120,duration:.45,ease:'power2.out'},{y:20,duration:.45,ease:'power2.in'}]},44.62);
T.to('#s8plane',{autoAlpha:0,scale:.3,duration:.18},45.5);
pop('#s8sent',45.5,{from:.6,d:.45}); cue(45.55,'check',.55);
T.fromTo('#s8av',{scale:.5,autoAlpha:0},{scale:1,autoAlpha:1,duration:.4,ease:'back.out(2)'},46.12);
cue(46.12,'notify',.6);
T.set('#s8av',{autoAlpha:0},0);
[ '#s8ring1','#s8ring2' ].forEach((r,i)=>T.fromTo(r,{autoAlpha:.8,scale:1},{autoAlpha:0,scale:1.9,duration:.8,ease:'power2.out',repeat:1},46.12+i*.3));
T.fromTo('#s8phone',{rotate:0},{rotate:2.5,duration:.06,yoyo:true,repeat:9,ease:'none'},46.14);
T.fromTo('#s8ans',{scale:1},{scale:1.15,duration:.3,yoyo:true,repeat:2},46.2);

/* ====================== S9 ====================== */
sceneTL('s9',46.8,50.3);
pop('#s9call',46.86,{from:.7,d:.5,x:-60}); cue(46.88,'click',.5);
T.fromTo('#rec9',{y:12},{y:0,duration:.4},46.9);
wave('#s9wave',16,400,90,GOLD,46.95,3.2);
pop('#s9bub',47.0,{from:.8,d:.5,x:60}); cue(47.0,'pop',.5);
revealWords('#s9q',46.8,50.3);
setExpr($('#rec9'),'calm',46.8); blink($('#rec9'),[48.1,49.6]);
cue(46.9,'typing',.3);

/* ====================== S10 ====================== */
sceneTL('s10',50.3,56.65);
pop('#s10circ',50.36,{from:.6,d:.6});
T.fromTo('#stu10',{y:140},{y:0,duration:.7,ease:'power3.out'},50.4);
setExpr($('#stu10'),'think',50.4); setExpr($('#stu10'),'worry',54.74); blink($('#stu10'),[51.7,53.3]);
T.fromTo('#stu10 .sweat',{y:-8,autoAlpha:0},{y:12,autoAlpha:1,duration:.6},54.9);
pop('#s10dots',50.7,{from:.2,d:.3}); pop('#s10cloud',50.8,{from:.5,d:.6,x:-40,ease:'back.out(1.4)'}); cue(50.8,'pop2',.5);
(function(){const c=$('#s10steps');const T0=[51.0,51.55,52.1];
  for(let i=0;i<3;i++){const r=document.createElement('div');r.id='stp'+i;r.className='abs';r.style.cssText=`left:90px;top:${70+i*205}px;width:880px;height:160px;background:#EEF2F8;border-radius:34px;box-shadow:0 10px 20px rgba(11,31,58,.18)`;
    r.innerHTML=`<div class="abs" style="left:26px;top:26px;width:108px;height:108px;border-radius:50%;background:${GOLD};text-align:center;font:800 62px/108px P;color:${NAVY}">${i+1}</div><div class="bar" style="left:166px;top:42px;width:${520-i*60}px;height:26px;background:${NAVY}"></div><div class="bar" style="left:166px;top:92px;width:${400-i*40}px;height:20px;background:#B7C3D8"></div><div class="abs" style="left:770px;top:34px;width:92px;height:92px" data-ic="1">${ICON.check}</div><div class="t g qm" style="left:760px;top:6px;font-size:130px;opacity:0;color:#E5484D">?</div>`;
    c.appendChild(r);
    pop(r,T0[i],{from:.6,d:.45,x:-30}); cue(T0[i],'pop',.45);
    T.to(r,{filter:'blur(7px)',opacity:.55,duration:.7,ease:'power2.inOut'},53.95+i*.2);
    T.to(r.querySelector('[data-ic]'),{autoAlpha:0,duration:.2},53.95+i*.2);
    T.fromTo(r.querySelector('.qm'),{autoAlpha:0,scale:.3},{autoAlpha:1,scale:1,duration:.4,ease:'back.out(2.4)'},55.28+i*.14);
  }})();
(function(){const c=$('#s10sheets');for(let i=0;i<7;i++){const e=document.createElement('div');e.style.cssText=`position:absolute;left:640px;top:880px;width:100px;height:110px;background:#fff;border-radius:16px;border-top:30px solid #E5484D;box-shadow:0 12px 24px rgba(0,0,0,.35);visibility:hidden`;c.appendChild(e);
  T.fromTo(e,{autoAlpha:1,x:0,y:0,rotate:0,scale:.8},{x:-80+i*30,y:-980-i*10,rotate:(rnd()-.5)*160,scale:1,duration:1.3,ease:'power1.in'},52.76+i*.12);T.set(e,{autoAlpha:0},52.76+i*.12+1.3);}})(); cue(52.76,'swish',.5);
T.fromTo('#s10mo',{autoAlpha:0,x:-60},{autoAlpha:1,x:0,duration:.5,ease:'power3.out'},52.76);
T.to('#s10mo',{autoAlpha:0,duration:.2},55.6);
T.set('#s10ex',{fontSize:0},0);
(function(){const e=document.createElement('div');e.className='chip red';e.id='s10exc';e.style.cssText='left:790px;top:800px;font-size:60px;visibility:hidden';e.textContent='Exact steps?';$('#s10').querySelector('.cam').appendChild(e);pop(e,55.82,{from:.5,d:.45});cue(55.82,'impact_soft',.5);})();

/* ====================== S11 ====================== */
sceneTL('s11',56.65,61.9);
pop('#s11L',56.72,{from:.8,d:.5,x:-60}); cue(56.74,'paper_slide',.5);
(function(){const c=$('#s11lines');for(let i=0;i<5;i++){const b=document.createElement('div');b.className='bar';b.style.cssText=`left:60px;top:${210+i*50}px;width:${i==4?300:660}px;height:22px;background:#B7C3D8;transform-origin:0 50%`;c.appendChild(b);T.fromTo(b,{scaleX:0},{scaleX:1,duration:.22,ease:'none'},57.76+i*.18);}})();
pop('#s11ok',58.58,{from:.3,d:.5,ease:'back.out(2.2)'}); cue(58.58,'check',.55); cue(57.76,'typing',.3);
pop('#s11R',59.04,{from:.8,d:.5,x:60}); cue(59.06,'paper_slide',.5);
wave('#s11wave',14,560,200,'#E5484D',59.2,2.6,8,.15);
pop('#s11vs',59.16,{from:.3,d:.5,ease:'back.out(2.4)'}); cue(59.16,'pop',.5);
pop('#s11sq',59.9,{from:.3,d:.4,ease:'back.out(2.4)'});
T.fromTo('#s11R',{x:0},{x:5,duration:.05,yoyo:true,repeat:11,ease:'none'},59.6);
T.fromTo('#s11diff',{autoAlpha:0,scale:2,rotate:-14},{autoAlpha:1,scale:1,rotate:-6,duration:.4,ease:'power3.out'},60.76); cue(60.76,'stamp',.75);
T.to('#s11L',{opacity:.55,duration:.4},60.8);

/* ====================== S12 ====================== */
sceneTL('s12',61.9,67.4,true);
pop('#s12strip',62.0,{from:.7,d:.5,y:-40}); cue(62.0,'notify',.4);
wave('#s12wave',14,270,70,GOLD,62.1,5.2,5,.2);
setExpr($('#rec12'),'calm',62.0);
pop('#s12nq',62.44,{from:.6,d:.45,x:-60}); cue(62.44,'pop',.5);
T.fromTo('#s12found',{autoAlpha:0,scale:2.2,rotate:-12},{autoAlpha:1,scale:1,rotate:-3,duration:.42,ease:'power3.out'},64.08); cue(64.08,'stamp',.8);
cue(63.7,'riser',.5);
pop('#s12q',64.92,{from:.85,d:.45,y:40}); cue(64.95,'impact_soft',.6);
revealWords('#s12qt',64.9,67.4);
(function(){const c=$('#s12slots');for(let i=0;i<3;i++){const x=290+i*470;const e=document.createElement('div');e.id='slot'+i;
  e.innerHTML=`<div class="card" style="left:0;top:0;width:420px;height:250px;border-radius:44px;border:6px solid ${GOLD}"></div><div class="abs" style="left:26px;top:26px;width:84px;height:84px;border-radius:50%;background:${NAVY};text-align:center;font:800 52px/84px P;color:#fff">${i+1}</div><div class="t n qm" style="left:0;top:20px;width:420px;text-align:center;font-size:190px;color:${GOLD}">?</div>`;
  e.style.cssText=`position:absolute;left:${x}px;top:700px;width:420px;height:250px;visibility:hidden`;c.appendChild(e);
  const t=65.4+i*.16;pop(e,t,{from:.5,d:.4,y:40}); cue(t,'pop2',.55);
  T.fromTo(e.querySelector('.qm'),{scale:1},{scale:1.18,duration:.35,yoyo:true,repeat:1,ease:'sine.inOut'},66.5+i*.16);}})();
T.fromTo('#s12strip',{y:0},{y:0},66);
cue(66.5,'tick',.4);

window.DUR = 67.24;
window.seek = t => { T.time(t,false); return true; };
