const ROOM_W = 1536, ROOM_H = 1024;
const CHAR_DISPLAY_H = 240;
const PROXIMITY      = 220;
const SPEED          = 310;

const NARRATIVE_SLIDES = [
  "her name is chaima.",
  "she was thirteen.",
  "on a thursday in july 2019,\nshe didn't come home after school.",
  "she was gone for eight hours.",
  "three people took her.",
  "two men. one woman.",
  "they had many knives.",
  "she came home that night.",
  "this is a day in her room.\na normal one.",
];

const ROOMS = {
  main: {
    bg: 'mainroom',
    overlays: ['bed'],
    door: { x:91, y:410, w:100, h:310, leadsTo:'second', spawnX:1300, spawnY:660 },
    colliders: [
      { x1:1065, y1:0, x2:1350, y2:650 },
      { x1:165,  y1:0, x2:490,  y2:520 },
    ],
    objects: [
      { id:'bed', pos:{x:1242, y:425},
        lines:[
          "i used to fall asleep\nbefore my head even hit the pillow.",
          "now i wait for something first.",
          "i don't know what.",
          "i keep the small lamp on.",
          "mama stopped asking why.",
          "i think that's its own kind of answer.",
        ]},
    ],
  },

  second: {
    bg: 'secondroom',
    overlays: ['closet','date','drawings','loveletter','prayercarpet','bag','paper','books','dualist'],
    door: { x:1340, y:410, w:100, h:310, leadsTo:'main', spawnX:240, spawnY:660 },
    colliders: [
      { x1:199, y1:0, x2:625, y2:560 },
    ],
    objects: [
      { id:'closet', pos:{x:396, y:291},
        lines:[
          "my clothes are the same as before.",
          "same colors. same cuts.",
          "people expected me to change somehow.",
          "like trauma has a dress code.",
          "it doesn't.",
          "i still wear short sleeves.",
          "i'm still the same person.",
          "mostly.",
        ]},
      { id:'date', pos:{x:1385, y:220},
        lines:[
          "eight hours.",
          "i counted it later.",
          "sitting right here, on this floor.",
          "shoes still on.",
          "i kept thinking —\neight hours is nothing.",
          "people lose eight hours to sleep.",
          "to school. to a bad film.",
          "it felt like something\nthat doesn't have a number.",
        ]},
      { id:'drawings', pos:{x:1355, y:640},
        lines:[
          "i started watching real things.",
          "not shows. actual gore.",
          "i think it was about proof.",
          "proof that the worst\ncan be looked at\nand survived.",
          "i started drawing after.",
          "what i saw gave me the lines.",
          "what happened to me\ngave me the faces.",
          "i know exactly whose they are.",
        ]},
      { id:'loveletter', pos:{x:995, y:605}, after:'showLetter',
        lines:[
          "ismail.",
          "we've never actually talked.",
          "but he said attack on titan\nto asma last week.",
          "i almost turned around.",
          "almost.",
          "there's something about him\nthat doesn't make me feel strange.",
          "he doesn't even know\nhe does that.",
          "i wrote him something.",
          "just for me. just to have it.",
        ]},
      { id:'prayercarpet', pos:{x:385, y:640},
        lines:[
          "i pray fajr before everyone\nin this house wakes up.",
          "it used to be just routine.",
          "now it's the only part of the day\nthat feels fully mine.",
          "i make du'a after.",
          "there's one i don't say out loud.",
          "i just hold it.",
          "i think allah understands\nwhat i mean even when\ni don't have the words.",
          "i think that's the whole point.",
        ]},
      { id:'bag', pos:{x:730, y:640},
        lines:[
          "i went back three weeks after.",
          "walked through the same gate.",
          "sat in the same row.",
          "everyone was completely normal.",
          "they were talking about\nsome show. laughing.",
          "and i just sat there thinking —",
          "how.",
          "how is everything\nstill the same size.",
        ]},
      { id:'paper', pos:{x:1305, y:315},
        lines:[
          "i wrote this down once\nbecause i needed it\nto be somewhere outside my head.",
          "i don't know what the word is\nfor what the man did.",
          "i knew something was wrong\nbefore i understood what it was.",
          "like when you're little\nand you touch something\nyou're not supposed to\nand you know immediately.",
          "except i didn't touch anything.",
          "it was done to me.",
          "i kept thinking about the knife.",
          "i think i focused on the knife\nso i didn't have to focus\non the other thing.",
          "i still don't have the right word.",
          "i don't think the word matters.",
          "i know what happened.",
          "i think that's enough\nto carry.",
        ]},
      { id:'books', pos:{x:865, y:625},
        lines:[
          "i found a word for it.\nfinally.",
          "zuhri.",
          "in north african folklore —\nalgerian too —\na zuhri is a child believed\nto carry something in their blood.",
          "djinn-touched. rare.",
          "people take them\nto find buried treasure.\nthe ritual needs the child.\nneeds their blood.",
          "one of the signs\nis the zouhri line.",
          "when your heart line\nand head line\nare the same line.\none single crease\nstraight across the palm.",
          "i looked at my hand.",
          "i have it.",
          "so that's why they took me.",
          "not random.\nnot just anyone.",
          "me specifically.",
          "i sat with that\nfor a long time.",
          "i'm still sitting with it.",
        ]},
      { id:'dualist', pos:{x:975, y:315},
        lines:[
          "a list of du'as.",
          "some i've been reading\nsince i was maybe seven.",
          "ayat al-kursi before sleep.",
          "al-falaq. an-nas.",
          "the ones for protection.",
          "i say those more now.",
          "there's one at the bottom\ni wrote myself.",
          "it's not from any book.",
          "it doesn't sound like the others.",
          "but i mean it more\nthan any of the others.",
          "i say it every single night.",
        ]},
    ],
  },
};

const SECOND_ROOM_OBJECTS = ['bed','closet','drawings','loveletter','prayercarpet','bag','paper','books','dualist'];
const seenObjects = new Set();
let endingTriggered = false;

const ENDING_LINES = [
  "...",
  "wait.",
  "i'm dizzy.",
  "i always get like this when i come\nout of that room.",
  "seven years.",
  "seven years and i still have to\nremind myself to breathe\nwhen i close that door.",
  "it's my birthday today.",
  "eighteen.",
  "i keep thinking —\nwhat does that mean.\nwhat do i do with eighteen.",
  "i survived something\nthat wasn't supposed to be survived.",
  "i used to watch things\nto make myself understand\nthat the worst can be looked at.",
  "i think i'm done watching those things.",
  "i think i've been done for a while\nand just didn't know\nhow to stop.",
  "i still draw.",
  "the faces are starting\nto look less like them.",
  "that's new.",
  "thirteen-year-old me\nwould not believe any of this.",
  "i started working out.",
  "running first. then other things.",
  "it started as trying to feel\nlike i was inside my body again.",
  "it turned into something else.",
  "girls in class tell me i'm pretty now.",
  "like it's new information.",
  "guys ask.",
  "a lot, actually.",
  "i say no to most of them.",
  "not because of what happened.",
  "but because of him.",
  "thirteen-year-old me would find that\nvery funny.",
  "ismail.",
  "okay so.",
  "we talked.",
  "properly.",
  "it started horribly at first,\nnot the meeting i planned.",
  "we talk about some interesting stuff.",
  "it's mostly me who starts the conversation.\n'you're fun to talk to.'\nhe said.\nand i find it hard to believe.",
  "we're friends now.",
  "actual friends.",
  "he really helped with my mental health these days.",
  "but he doesn't like me back.",
  "thirteen-year-old me\nwrote him a letter\nshe never sent.",
  "i think she'd be happy\nit turned into this instead.",
  "honestly i think she'd be\nhappy about most of it.",
  "she just couldn't see it yet.",
  "okay.",
  "happy birthday, chaima.",
  ".",
  ". .",
  ". . .",
  "[ thank you for playing ]",
];

function wouldCollide(nx, ny) {
  const hw = 26;
  for (const c of (ROOMS[room].colliders || [])) {
    if (nx + hw > c.x1 && nx - hw < c.x2 && ny > c.y1 && ny < c.y2) return true;
  }
  return false;
}

function clampToRoom(x, y) {
  let minX, maxX, minY, maxY;
  if (room === 'main') {
    if      (y >= 420) minX = 185;
    else if (y >= 350) minX = 210;
    else               minX = 230;
    maxX = 1290;
    minY = 185;
    const inCorridor = (x > 575 && x < 825);
    maxY = inCorridor ? 905 : 790;
  } else {
    minX = 230; maxX = 1355; minY = 185; maxY = 790;
  }
  return {
    x: Math.max(minX + 26, Math.min(maxX - 26, x)),
    y: Math.max(minY + CHAR_DISPLAY_H, Math.min(maxY, y)),
  };
}

function getNearObject() {
  let best = null, bestD = PROXIMITY;
  const px = P.x, py = P.y - CHAR_DISPLAY_H * 0.5;
  for (const o of ROOMS[room].objects) {
    const d = Math.hypot(px - o.pos.x, py - o.pos.y);
    if (d < bestD) { best = o; bestD = d; }
  }
  return best;
}

function getNearDoor() {
  const d = ROOMS[room].door;
  const cx = d.x + d.w * 0.5, cy = d.y + d.h * 0.5;
  return Math.hypot(P.x - cx, (P.y - CHAR_DISPLAY_H * 0.5) - cy) < PROXIMITY ? d : null;
}

function getNearest() {
  if (dlgOpen || inTransition) return null;
  if (getNearDoor()) return { type:'door' };
  const obj = getNearObject();
  return obj ? { type:'object', obj } : null;
}

const canvas  = document.getElementById('canvas');
const ctx     = canvas.getContext('2d');
const wrap    = document.getElementById('wrap');
const fadeEl  = document.getElementById('fade');
const dlgEl   = document.getElementById('dlg');
const dlgText = document.getElementById('dlg-text');
const narrEl  = document.getElementById('narrative');
const narrTxt = document.getElementById('narrative-text');

let scale = 1;
let gameState = 'intro';
let room = 'main';
let inTransition = false;

const P = { x:760, y:660, facing:1, moving:false, frame:0, frameT:0, idleT:0 };
const K = { up:false, dn:false, lt:false, rt:false };

window.addEventListener('keydown', e => {
  if (e.key==='ArrowUp'    ||e.key==='w'||e.key==='W') K.up=true;
  if (e.key==='ArrowDown'  ||e.key==='s'||e.key==='S') K.dn=true;
  if (e.key==='ArrowLeft'  ||e.key==='a'||e.key==='A') K.lt=true;
  if (e.key==='ArrowRight' ||e.key==='d'||e.key==='D') K.rt=true;
  if (e.key==='e'||e.key==='E') doInteract();
  if (e.key===' '||e.key==='Enter') {
    if (gameState==='narrative') advanceNarrative();
    else if (dlgOpen && !dlgClosing) advanceDlg();
  }
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key)) e.preventDefault();
});
window.addEventListener('keyup', e => {
  if (e.key==='ArrowUp'    ||e.key==='w'||e.key==='W') K.up=false;
  if (e.key==='ArrowDown'  ||e.key==='s'||e.key==='S') K.dn=false;
  if (e.key==='ArrowLeft'  ||e.key==='a'||e.key==='A') K.lt=false;
  if (e.key==='ArrowRight' ||e.key==='d'||e.key==='D') K.rt=false;
});

canvas.addEventListener('click', () => {
  if (gameState !== 'game' || inTransition || dlgClosing) return;
  if (dlgOpen) { advanceDlg(); return; }
  doInteract();
});
narrEl.addEventListener('click', () => {
  if (gameState === 'narrative') advanceNarrative();
});

const imgs = {};
function loadImg(key, src) {
  return new Promise(res => {
    const i = new Image();
    i.onload  = () => { imgs[key]=i; res(); };
    i.onerror = () => { imgs[key]=null; res(); };
    i.src = src;
  });
}
function loadAll() {
  return Promise.all([
    loadImg('mainroom',    'assets/mainroom.png'),
    loadImg('secondroom',  'assets/secondroom.png'),
    loadImg('idle',        'assets/idle.png'),
    loadImg('idle2',       'assets/idle2.png'),
    loadImg('walk1',       'assets/walk1.png'),
    loadImg('walk2',       'assets/walk2.png'),
    loadImg('bed',         'assets/bed.png'),
    loadImg('closet',      'assets/closet.png'),
    loadImg('date',        'assets/date.png'),
    loadImg('drawings',    'assets/drawings.png'),
    loadImg('loveletter',  'assets/loveletter.png'),
    loadImg('prayercarpet','assets/prayercarpet.png'),
    loadImg('bag',         'assets/bag.png'),
    loadImg('paper',       'assets/paper.png'),
    loadImg('books',       'assets/books.png'),
    loadImg('dualist',     'assets/dualist.png'),
  ]);
}

let dlgLines=[], dlgIdx=0, dlgOpen=false, dlgClosing=false, dlgAfter=null, typeTimer=null;

function openDlg(lines, after, objId) {
  if (dlgClosing) return;
  dlgLines=lines; dlgIdx=0; dlgOpen=true; dlgAfter=after||null;
  if (objId && SECOND_ROOM_OBJECTS.includes(objId)) seenObjects.add(objId);
  dlgEl.style.display='block';
  requestAnimationFrame(()=> dlgEl.classList.add('visible'));
  typeLine(lines[0]);
}
function typeLine(text) {
  dlgText.textContent='';
  let i=0;
  clearInterval(typeTimer);
  typeTimer=setInterval(()=>{
    dlgText.textContent+=text[i++];
    if(i>=text.length) clearInterval(typeTimer);
  }, 22);
}
function advanceDlg() {
  if (!dlgOpen || dlgClosing) return;
  clearInterval(typeTimer);
  if (dlgText.textContent.length < dlgLines[dlgIdx].length) {
    dlgText.textContent=dlgLines[dlgIdx]; return;
  }
  dlgIdx++;
  if (dlgIdx>=dlgLines.length) {
    dlgOpen=false; dlgClosing=true;
    dlgEl.classList.remove('visible');
    setTimeout(()=>{ dlgEl.style.display='none'; dlgClosing=false; if(dlgAfter==='showLetter') showLetter(); },260);
    return;
  }
  typeLine(dlgLines[dlgIdx]);
}

function showLetter() {
  const lb=document.getElementById('letter-bg');
  lb.classList.add('on');
  requestAnimationFrame(()=> lb.classList.add('visible'));
}
function closeLetter() {
  const lb=document.getElementById('letter-bg');
  lb.classList.remove('visible');
  setTimeout(()=> lb.classList.remove('on'),400);
}

function doInteract() {
  if (gameState!=='game'||inTransition||dlgClosing) return;
  if (dlgOpen) { advanceDlg(); return; }
  if (getNearDoor()) { doTransition(); return; }
  const obj=getNearObject();
  if (obj) openDlg(obj.lines, obj.after, obj.id);
}

function doTransition() {
  if (inTransition) return;

  const door = ROOMS[room].door;
  const leavingSecond = room === 'second' && door.leadsTo === 'main';

  if (leavingSecond && !endingTriggered) {
    const seen = SECOND_ROOM_OBJECTS.filter(id => seenObjects.has(id)).length;
    const total = SECOND_ROOM_OBJECTS.length;
    if (seen >= total) {
      endingTriggered = true;
      triggerEnding();
      return;
    }
    const missing = SECOND_ROOM_OBJECTS.filter(id => !seenObjects.has(id));
    console.log(`seen ${seen}/${total} — missing:`, missing);
  }

  inTransition=true;
  fadeEl.classList.add('on');
  setTimeout(()=>{
    room=door.leadsTo; P.x=door.spawnX; P.y=door.spawnY;
    P.moving=false; K.up=K.dn=K.lt=K.rt=false;
    setTimeout(()=>{
      fadeEl.classList.remove('on');
      setTimeout(()=>{ inTransition=false; },600);
    },120);
  },600);
}

function resize() {
  const sx=window.innerWidth/ROOM_W, sy=window.innerHeight/ROOM_H;
  scale=Math.min(sx,sy);
  canvas.width =Math.round(ROOM_W*scale);
  canvas.height=Math.round(ROOM_H*scale);
  wrap.style.width =canvas.width+'px';
  wrap.style.height=canvas.height+'px';
  const ec = document.querySelector('#wrap canvas:last-child');
  if (ec && ec !== canvas) { ec.width = canvas.width; ec.height = canvas.height; }
}
window.addEventListener('resize',resize);

let narrIdx=0, narrReady=true;

function beginNarrative() {
  document.getElementById('intro').classList.remove('on');
  narrEl.classList.add('on');
  gameState='narrative';
  narrIdx=0;
  showNarrSlide(NARRATIVE_SLIDES[0]);
}

function showNarrSlide(text) {
  narrReady=false;
  narrTxt.classList.remove('show');
  setTimeout(()=>{
    narrTxt.textContent=text;
    narrTxt.classList.add('show');
    setTimeout(()=>{ narrReady=true; },700);
  },350);
}

function skipNarrative() {
  narrTxt.classList.remove('show');
  narrEl.classList.remove('on');
  startGame();
}

function advanceNarrative() {
  if (!narrReady) return;
  narrIdx++;
  if (narrIdx>=NARRATIVE_SLIDES.length) {
    narrTxt.classList.remove('show');
    setTimeout(()=>{
      narrEl.classList.remove('on');
      startGame();
    },700);
    return;
  }
  showNarrSlide(NARRATIVE_SLIDES[narrIdx]);
}

function startGame() {
  gameState='game'; P.x=760; P.y=660; room='main';
  fadeEl.classList.add('on');
  setTimeout(()=> fadeEl.classList.remove('on'),50);
}

function update(dt) {
  if (dlgOpen||inTransition) return;
  let vx=0, vy=0;
  if(K.lt) vx=-1; if(K.rt) vx=1; if(K.up) vy=-1; if(K.dn) vy=1;
  if(vx&&vy){vx*=0.707;vy*=0.707;}
  P.moving=!!(vx||vy);
  if(vx) P.facing=vx>0?1:-1;

  const nx=P.x+vx*SPEED*dt;
  const ny=P.y+vy*SPEED*dt;
  const cx=clampToRoom(nx,ny);

  if (!wouldCollide(cx.x,cx.y)) {
    P.x=cx.x; P.y=cx.y;
  } else {
    const slideX=clampToRoom(nx,P.y);
    if (!wouldCollide(slideX.x,slideX.y)) { P.x=slideX.x; P.y=slideX.y; }
    else {
      const slideY=clampToRoom(P.x,ny);
      if (!wouldCollide(slideY.x,slideY.y)) { P.x=slideY.x; P.y=slideY.y; }
    }
  }

  if(P.moving){ P.frameT+=dt; if(P.frameT>0.13){P.frameT=0; P.frame=1-P.frame;} }
  else        { P.idleT +=dt; if(P.idleT >0.7 ){P.idleT =0; P.frame=1-P.frame;} }
}

const gCanvas=document.createElement('canvas');
gCanvas.width=200; gCanvas.height=200;
const gCtx=gCanvas.getContext('2d');
function makeGrain(){
  const d=gCtx.createImageData(200,200);
  for(let i=0;i<d.data.length;i+=4){
    const v=Math.random()*24|0;
    d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=24;
  }
  gCtx.putImageData(d,0,0);
}

function drawLampGlow() {
  const lx=370, ly=248;
  const flicker=Math.random();
  const radius=95+flicker*18;
  const alpha=0.13+flicker*0.06;
  const g=ctx.createRadialGradient(lx,ly,0,lx,ly,radius);
  g.addColorStop(0,  `rgba(230,175,70,${alpha*2.2})`);
  g.addColorStop(0.3,`rgba(190,130,40,${alpha})`);
  g.addColorStop(0.7,`rgba(130,80,20,${alpha*0.4})`);
  g.addColorStop(1,  'rgba(0,0,0,0)');
  ctx.fillStyle=g;
  ctx.fillRect(lx-radius,ly-radius,radius*2,radius*2);
}

function render() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.save();
  ctx.scale(scale,scale);

  const rd=ROOMS[room];
  if(imgs[rd.bg]) ctx.drawImage(imgs[rd.bg],0,0,ROOM_W,ROOM_H);

  if(room==='main') drawLampGlow();

  const nearest=getNearest();

  for (const key of rd.overlays) {
    if (!imgs[key]) continue;
    ctx.drawImage(imgs[key],0,0,ROOM_W,ROOM_H);
    const isNear = nearest && nearest.type==='object' && nearest.obj.id===key;
    if (isNear) {
      ctx.save();
      ctx.globalCompositeOperation='lighter';
      ctx.globalAlpha=0.16+Math.random()*0.10;
      ctx.drawImage(imgs[key],0,0,ROOM_W,ROOM_H);
      ctx.restore();
      drawELabel(nearest.obj.pos.x, nearest.obj.pos.y-100);
    }
  }

  const sprKey=P.moving?(P.frame===0?'walk1':'walk2'):(P.frame===0?'idle':'idle2');
  const spr=imgs[sprKey]||imgs['idle'];
  if(spr&&spr.naturalWidth){
    const dh=CHAR_DISPLAY_H;
    const dw=Math.round(spr.naturalWidth/spr.naturalHeight*dh);
    ctx.save();
    if(P.facing===-1){ ctx.translate(P.x,0); ctx.scale(-1,1); ctx.drawImage(spr,-dw/2,P.y-dh,dw,dh); }
    else              { ctx.drawImage(spr,P.x-dw/2,P.y-dh,dw,dh); }
    ctx.restore();
  }

  ctx.fillStyle='rgba(6,0,14,0.20)';
  ctx.fillRect(0,0,ROOM_W,ROOM_H);

  const vig=ctx.createRadialGradient(ROOM_W/2,ROOM_H/2,ROOM_H*0.13,ROOM_W/2,ROOM_H/2,ROOM_H*0.97);
  vig.addColorStop(0,'rgba(0,0,0,0)');
  vig.addColorStop(1,'rgba(0,0,0,0.78)');
  ctx.fillStyle=vig; ctx.fillRect(0,0,ROOM_W,ROOM_H);

  if(nearest&&nearest.type==='door'){
    const door=ROOMS[room].door;
    drawELabel(door.x+door.w*0.5, door.y-30);
  }

  makeGrain();
  ctx.fillStyle=ctx.createPattern(gCanvas,'repeat');
  ctx.fillRect(0,0,ROOM_W,ROOM_H);

  ctx.restore();

  if(gameState==='game'&&!dlgOpen&&!inTransition){
    const fs=Math.round(scale*9);
    ctx.font=`${fs}px "Press Start 2P",monospace`;
    ctx.textAlign='right';
    ctx.fillStyle='rgba(28,8,44,0.45)';
    ctx.fillText('[ E ]  interact', canvas.width-12, canvas.height-26);
    ctx.fillText('[ WASD ]  move',  canvas.width-12, canvas.height-11);

    const _s = SECOND_ROOM_OBJECTS.filter(id => seenObjects.has(id)).length;
    const _t = SECOND_ROOM_OBJECTS.length;
    ctx.textAlign='left';
    ctx.fillStyle = _s===_t ? 'rgba(160,110,220,0.95)' : 'rgba(110,70,160,0.75)';
    ctx.fillText(`memories  ${_s} / ${_t}`, 12, canvas.height-11);
  }
}

function drawELabel(x,y){
  ctx.font='13px "Press Start 2P",monospace';
  ctx.textAlign='center';
  ctx.fillStyle=`rgba(160,110,220,${0.50+Math.random()*0.32})`;
  ctx.fillText('[E]',x,y);
}

let endingState    = 'idle';
let endingBlack    = 0;
let endingEyeFrame = 0;
let endingEyeT     = 0;
const EYE_TIMING   = [0.9, 1.1, 1.0, 1.5];
let endingHoldT    = 0;
let endingDlgIdx   = 0;
let endingDlgText  = '';
let endingTyping   = false;
let endingTypeTimer= null;

function triggerEnding() {
  K.up=K.dn=K.lt=K.rt=false;
  P.moving = false;
  gameState = 'ending';
  endingState = 'blackout';
  endingBlack = 0;

  window.addEventListener('keydown', endingKeyHandler, true);
}

function endingKeyHandler(e) {
  if ([' ','Enter','e','E','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) {
    e.stopImmediatePropagation();
    e.preventDefault();
  }
  if (e.key===' '||e.key==='Enter'||e.key==='e'||e.key==='E') endingAdvance();
}

function endingAdvance() {
  if (endingState !== 'dialogue') return;
  if (endingTyping) {
    clearInterval(endingTypeTimer);
    endingTyping = false;
    endingDlgText = ENDING_LINES[endingDlgIdx];
    return;
  }
  endingDlgIdx++;
  if (endingDlgIdx >= ENDING_LINES.length) { endingState = 'done'; return; }
  endingStartLine(ENDING_LINES[endingDlgIdx]);
}

function endingStartLine(text) {
  endingDlgText = '';
  endingTyping = true;
  let i = 0;
  clearInterval(endingTypeTimer);
  endingTypeTimer = setInterval(() => {
    endingDlgText += text[i++];
    if (i >= text.length) { clearInterval(endingTypeTimer); endingTyping = false; }
  }, 30);
}

function updateEnding(dt) {
  if (endingState === 'blackout') {
    endingBlack = Math.min(1, endingBlack + dt * 0.7);
    if (endingBlack >= 1) {
      endingState = 'eyes';
      endingEyeFrame = 0;
      endingEyeT = 0;
      endingHoldT = 0;
    }
  } else if (endingState === 'eyes') {
    endingEyeT += dt;
    if (endingEyeFrame < 3 && endingEyeT >= EYE_TIMING[endingEyeFrame]) {
      endingEyeFrame++;
      endingEyeT = 0;
    }
    if (endingEyeFrame >= 3) {
      endingHoldT += dt;
      if (endingHoldT >= 1.5) {
        endingState = 'dialogue';
        endingDlgIdx = 0;
        endingStartLine(ENDING_LINES[0]);
      }
    }
  }
}

function renderEnding() {
  const W = canvas.width, H = canvas.height;

  if (endingState === 'blackout') {
    ctx.save();
    ctx.scale(scale, scale);
    const rd = ROOMS[room];
    if (imgs[rd.bg]) ctx.drawImage(imgs[rd.bg], 0, 0, ROOM_W, ROOM_H);
    const sprKey = P.frame===0 ? 'idle' : 'idle2';
    const spr = imgs[sprKey];
    if (spr && spr.naturalWidth) {
      const dh = CHAR_DISPLAY_H;
      const dw = Math.round(spr.naturalWidth / spr.naturalHeight * dh);
      if (P.facing===-1) { ctx.translate(P.x,0); ctx.scale(-1,1); ctx.drawImage(spr,-dw/2,P.y-dh,dw,dh); }
      else ctx.drawImage(spr, P.x-dw/2, P.y-dh, dw, dh);
    }
    ctx.restore();
    ctx.fillStyle = `rgba(0,0,0,${endingBlack})`;
    ctx.fillRect(0, 0, W, H);
    return;
  }

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  if (endingState === 'eyes') {
    renderEyes(ctx, W, H, endingEyeFrame);
    const gd = ctx.createImageData(W, H);
    for (let i = 0; i < gd.data.length; i+=4) {
      const v = Math.random()*18|0;
      gd.data[i]=gd.data[i+1]=gd.data[i+2]=v; gd.data[i+3]=15;
    }
    ctx.putImageData(gd, 0, 0);
    return;
  }

  if (endingState === 'dialogue') {
    renderEndingDialogue(ctx, W, H);
    return;
  }

  if (endingState === 'done') {
    ctx.font = `${Math.round(W/140)}px "Press Start 2P",monospace`;
    ctx.fillStyle = 'rgba(60,30,90,0.6)';
    ctx.textAlign = 'center';
    ctx.fillText('[ end ]', W/2, H/2);
  }
}

function renderEyes(c, W, H, frame) {
  const cx = W * 0.5;
  const cy = H * 0.40;
  const gap = W * 0.12;
  const eW  = Math.round(W * 0.09);
  const eH  = Math.round(H * 0.055);
  const px  = Math.max(2, Math.round(W / 180));

  const grd = c.createRadialGradient(cx, cy, 0, cx, cy, W*0.3);
  grd.addColorStop(0, 'rgba(30,6,50,0.9)');
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = grd;
  c.fillRect(0, 0, W, H);

  const openH = frame===0 ? 0 : frame===1 ? px*2 : frame===2 ? eH*0.5 : eH;

  [-1,1].forEach(side => {
    const ex = Math.round(cx + side*gap - eW/2);
    const ey = Math.round(cy - openH/2);

    if (openH > 0) {
      c.fillStyle = '#ccc0de';
      c.fillRect(ex, ey, eW, Math.ceil(openH));
      if (frame >= 2) {
        const iX = ex + Math.round(eW*0.18), iW = Math.round(eW*0.64), iH = Math.ceil(openH*0.85);
        c.fillStyle = '#360870';
        c.fillRect(iX, ey + Math.round(openH*0.08), iW, iH);
        c.fillStyle = '#060010';
        c.fillRect(iX+Math.round(iW*0.28), ey+Math.round(openH*0.22), Math.round(iW*0.44), Math.round(iH*0.55));
      }
    }
    c.fillStyle = '#140620';
    c.fillRect(ex-px, Math.round(cy-openH/2)-px*2, eW+px*2, px*2);
    if (openH>0) c.fillRect(ex, Math.round(cy+openH/2), eW, px*2);
    if (frame===0) c.fillRect(ex, Math.round(cy)-px, eW, px*2);
  });
}

function renderEndingDialogue(c, W, H) {
  const line = ENDING_LINES[endingDlgIdx] || '';
  const isSpecial = ['.', '. .', '. . .', '[ thank you for playing ]'].includes(line.trim());
  const fs = Math.max(8, Math.round(W / (isSpecial ? 110 : 145)));

  c.font = `${fs}px "Press Start 2P",monospace`;
  c.textAlign = 'center';
  c.fillStyle = isSpecial ? 'rgba(80,40,110,0.95)' : '#523070';

  const rows = endingDlgText.split('\n');
  const lineH = fs * 3.2;
  const startY = H/2 - (rows.length * lineH)/2 + fs;
  rows.forEach((row, i) => c.fillText(row, W/2, startY + i*lineH));

  if (!endingTyping && endingDlgIdx < ENDING_LINES.length-1) {
    if (Math.floor(Date.now()/650)%2===0) {
      c.font = `${Math.round(fs*0.65)}px "Press Start 2P",monospace`;
      c.fillStyle = 'rgba(50,20,80,0.6)';
      c.fillText('▼', W/2, H*0.83);
    }
  }
}

let lastTs=0;
function loop(ts){
  const dt = Math.min((ts-lastTs)/1000, 0.05);
  lastTs = ts;
  if (gameState==='game')    { update(dt); render(); }
  if (gameState==='ending')  { updateEnding(dt); ctx.clearRect(0,0,canvas.width,canvas.height); renderEnding(); }
  requestAnimationFrame(loop);
}

resize();
document.getElementById('intro').classList.add('on');
loadAll().then(()=>{
  requestAnimationFrame(ts=>{ lastTs=ts; requestAnimationFrame(loop); });
});