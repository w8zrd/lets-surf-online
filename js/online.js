/* ============================================================
   Let's Surf — Online Layer v3
   Currency tiers · Loadout screen · Boosters · Shop rework
============================================================ */
(() => {
'use strict';

/* ══════════════════════════════════════
   CURRENCY TIERS
   🪙 Gold  — earned by playing, buys Common/Rare skins + boosters/shields
   💎 Gems  — bought with real money, buys Epic/Legendary skins + bundles
══════════════════════════════════════ */

/* ══════════════════════════════════════
   SKIN CATALOGUE  
   rarity tiers and which currency they cost:
     common    → free (starter)
     rare      → 🪙 gold
     epic      → 🪙 gold (larger amount)
     legendary → 💎 gems only
══════════════════════════════════════ */
const CHARACTERS = [
  // COMMON — free starter
  { id:'classic',   name:'Classic',      icon:'🏄',  rarity:'common',    price:0,    currency:'free', desc:'The original surfer. Everyone starts here.' },
  // RARE — gold
  { id:'ninja',     name:'Ninja',        icon:'🥷',  rarity:'rare',      price:600,  currency:'gold', desc:'Silent and swift. Cuts through waves like a blade.' },
  { id:'viking',    name:'Viking',       icon:'🧔',  rarity:'rare',      price:750,  currency:'gold', desc:'Born in rough seas. Waves fear the Viking.' },
  { id:'pirate',    name:'Pirate',       icon:'🏴‍☠️', rarity:'rare',      price:700,  currency:'gold', desc:'Sails the surf with a crew of none.' },
  // EPIC — gold (higher cost)
  { id:'astronaut', name:'Astronaut',    icon:'👨‍🚀', rarity:'epic',      price:1800, currency:'gold', desc:'Zero gravity technique. Defies physics on the wave.' },
  { id:'robot',     name:'Robot',        icon:'🤖',  rarity:'epic',      price:1600, currency:'gold', desc:'Precision-engineered surfing unit. Never wipes out.' },
  { id:'samurai',   name:'Samurai',      icon:'⚔️',  rarity:'epic',      price:2000, currency:'gold', desc:'Discipline meets the ocean. Pure mastery.' },
  // LEGENDARY — gems only
  { id:'dragon',    name:'Dragon Rider', icon:'🐉',  rarity:'legendary', price:120,  currency:'gems', desc:'Commands the sea. Only the chosen can ride.' },
  { id:'mermaid',   name:'Mermaid',      icon:'🧜',  rarity:'legendary', price:100,  currency:'gems', desc:'Born of the ocean. The wave bends to her will.' },
  { id:'god',       name:'Poseidon',     icon:'🔱',  rarity:'legendary', price:150,  currency:'gems', desc:'The ocean god himself. Absolute dominance.' },
];

const BOARDS = [
  // COMMON — free
  { id:'standard',  name:'Standard',     icon:'🏂',  rarity:'common',    price:0,    currency:'free', desc:'Classic shortboard. A solid foundation.' },
  // RARE — gold
  { id:'shark',     name:'Sharkboard',   icon:'🦈',  rarity:'rare',      price:550,  currency:'gold', desc:'Tear through waves like a predator.' },
  { id:'rocket',    name:'Rocket',       icon:'🚀',  rarity:'rare',      price:650,  currency:'gold', desc:'Lightweight and fast. Built for speed.' },
  { id:'bamboo',    name:'Bamboo',       icon:'🎋',  rarity:'rare',      price:500,  currency:'gold', desc:'Natural flex. Flows with the wave perfectly.' },
  // EPIC — gold
  { id:'neon',      name:'Neon Rider',   icon:'🌈',  rarity:'epic',      price:1500, currency:'gold', desc:'Leaves a blinding light trail through the water.' },
  { id:'fire',      name:'Fireboard',    icon:'🔥',  rarity:'epic',      price:1400, currency:'gold', desc:'Scorches the water beneath. Blazing fast.' },
  { id:'storm',     name:'Stormboard',   icon:'⛈️',  rarity:'epic',      price:1700, currency:'gold', desc:'Channel the storm. Extra stability in chaos.' },
  // LEGENDARY — gems
  { id:'cloud',     name:'Cloud 9',      icon:'☁️',  rarity:'legendary', price:90,   currency:'gems', desc:'Floats above the ocean. Defies everything.' },
  { id:'kraken',    name:'Kraken',       icon:'🦑',  rarity:'legendary', price:110,  currency:'gems', desc:'Forged from a kraken tentacle. Pure legend.' },
  { id:'aurora',    name:'Aurora',       icon:'🌌',  rarity:'legendary', price:130,  currency:'gems', desc:'Ride the northern lights across the wave.' },
];

/* ══════════════════════════════════════
   BOOSTERS — bought with gold, consumable
   One active per run · double-tap to activate
══════════════════════════════════════ */
const BOOSTERS = [
  { id:'speed',    name:'Speed Burst',    icon:'⚡', color:'#f5c842',
    desc:'Instantly surges your speed for 8 seconds.',
    price:80,  maxStack:10,
    effect:'2x speed for 8s. Double-tap to activate mid-run.' },
  { id:'magnet',   name:'Magnet',         icon:'🧲', color:'#42a5f5',
    desc:'Pulls nearby coins and collectibles to you for 10 seconds.',
    price:100, maxStack:10,
    effect:'Auto-collect nearby items for 10s. Double-tap to activate.' },
  { id:'ghost',    name:'Ghost Wave',     icon:'👻', color:'#ce93d8',
    desc:'Phase through one obstacle without crashing.',
    price:150, maxStack:5,
    effect:'Pass through 1 obstacle. Activates automatically on impact.' },
  { id:'multiplier',name:'Score Booster', icon:'✨', color:'#ff9800',
    desc:'Doubles your score multiplier for the entire run.',
    price:200, maxStack:5,
    effect:'2x score for whole run. Equip before game starts.' },
  { id:'time',     name:'Time Freeze',    icon:'⏳', color:'#80cbc4',
    desc:'Slows obstacles for 6 seconds while you stay fast.',
    price:180, maxStack:5,
    effect:'Slow-mo environment for 6s. Double-tap to activate.' },
];

/* ══════════════════════════════════════
   SHIELDS — bought with gold, consumable
   Stack up before a run, each absorbs one crash
══════════════════════════════════════ */
const SHIELD_TIERS = [
  { id:'s1', label:'+1 Shield',  count:1, price:150,  icon:'🛡️' },
  { id:'s3', label:'+3 Shields', count:3, price:380,  icon:'🛡️🛡️🛡️' },
  { id:'s5', label:'+5 Shields', count:5, price:550,  icon:'💠 Bundle', },
];
const MAX_SHIELDS = 5;

/* ══════════════════════════════════════
   GEM PACKS — "real money" tiers
══════════════════════════════════════ */
const GEM_PACKS = [
  { id:'gp1', label:'Handful',   gems:80,   price:'$0.99',  bonus:'',         icon:'💎',    popular:false },
  { id:'gp2', label:'Pouch',     gems:200,  price:'$1.99',  bonus:'+20 free', icon:'💎💎',  popular:false },
  { id:'gp3', label:'Chest',     gems:550,  price:'$4.99',  bonus:'+50 free', icon:'💎💎💎',popular:true  },
  { id:'gp4', label:'Vault',     gems:1200, price:'$9.99',  bonus:'+150 free',icon:'🏆',    popular:false },
  { id:'gp5', label:'Ocean',     gems:2800, price:'$19.99', bonus:'+500 free',icon:'🌊',    popular:false },
];

/* ══════════════════════════════════════
   BUNDLES — gems only, themed sets
══════════════════════════════════════ */
const BUNDLES = [
  { id:'starter', name:'Starter Wave',  icons:'🥷🚀',  desc:'Ninja + Rocket Board',          price:80,  hot:false },
  { id:'legend',  name:'Legend of the Sea', icons:'🐉☁️', desc:'Dragon Rider + Cloud 9 Board', price:200, hot:true  },
  { id:'storm',   name:'Storm Chaser',  icons:'⚔️⛈️',  desc:'Samurai + Stormboard',          price:160, hot:false },
  { id:'deep',    name:'Deep Ocean',    icons:'🧜🦑',  desc:'Mermaid + Kraken Board',         price:190, hot:false },
];

/* ══════════════════════════════════════
   TROPHIES
══════════════════════════════════════ */
const TROPHIES = [
  { id:'e100',  cat:'Endless',    icon:'🌊', name:'First Wave',      desc:'Score 100m in Endless',       xp:50,  check:s=>s.endless>=100 },
  { id:'e500',  cat:'Endless',    icon:'🏄', name:'Catching Swells', desc:'Score 500m in Endless',       xp:100, check:s=>s.endless>=500 },
  { id:'e1000', cat:'Endless',    icon:'🌀', name:'Tube Rider',      desc:'Score 1000m in Endless',      xp:200, check:s=>s.endless>=1000 },
  { id:'e5000', cat:'Endless',    icon:'🔱', name:'Ocean Master',    desc:'Score 5000m in Endless',      xp:500, check:s=>s.endless>=5000 },
  { id:'tt60',  cat:'Time Trial', icon:'⏱️', name:'Speed Demon',     desc:'Finish Time Trial under 60s', xp:150, check:s=>s.timetrial>0&&s.timetrial<=60 },
  { id:'tt45',  cat:'Time Trial', icon:'⚡', name:'Lightning Surf',  desc:'Under 45s',                   xp:300, check:s=>s.timetrial>0&&s.timetrial<=45 },
  { id:'tt30',  cat:'Time Trial', icon:'🚀', name:'Mach Wave',       desc:'Under 30s',                   xp:600, check:s=>s.timetrial>0&&s.timetrial<=30 },
  { id:'zz10',  cat:'Zig Zag',    icon:'↔️', name:'Gate Hopper',     desc:'Pass 10 gates',               xp:75,  check:s=>s.zigzag>=10 },
  { id:'zz25',  cat:'Zig Zag',    icon:'🎯', name:'Slalom King',     desc:'Pass 25 gates',               xp:150, check:s=>s.zigzag>=25 },
  { id:'zz50',  cat:'Zig Zag',    icon:'🏆', name:'Perfect Line',    desc:'Pass 50 gates',               xp:350, check:s=>s.zigzag>=50 },
  { id:'fr1',   cat:'Social',     icon:'🤝', name:'Making Waves',    desc:'Add first friend',            xp:100, check:(s,u)=>u.friends&&u.friends.length>=1 },
  { id:'rw1',   cat:'Social',     icon:'🥇', name:'Race Champion',   desc:'Win a race',                  xp:250, check:(s,u)=>u.raceWins>=1 },
  { id:'rw5',   cat:'Social',     icon:'🏅', name:'Podium Regular',  desc:'Win 5 races',                 xp:500, check:(s,u)=>u.raceWins>=5 },
  { id:'all',   cat:'Explorer',   icon:'🗺️', name:'Explorer',        desc:'Score in all 3 modes',        xp:200, check:s=>s.endless>0&&s.timetrial>0&&s.zigzag>0 },
  { id:'g10',   cat:'Explorer',   icon:'💪', name:'Never Give Up',   desc:'Play 10 total games',         xp:100, check:(s,u)=>u.gamesPlayed>=10 },
];

const DEMO_FRIENDS = [
  { username:'wavebro99',   displayName:'WaveBro99',  online:true,  score:3240 },
  { username:'surfer_kate', displayName:'SurferKate', online:true,  score:1870 },
  { username:'cooldude42',  displayName:'CoolDude42', online:false, score:820  },
];

const LB_SEEDS = [
  { displayName:'KonaKing',   scores:{ endless:8420, timetrial:28.4, zigzag:68 } },
  { displayName:'WaveRider',  scores:{ endless:6100, timetrial:31.1, zigzag:54 } },
  { displayName:'Sharkbait',  scores:{ endless:4800, timetrial:35.7, zigzag:44 } },
  { displayName:'TubeQueen',  scores:{ endless:3100, timetrial:40.0, zigzag:38 } },
  { displayName:'SaltySam',   scores:{ endless:2200, timetrial:44.3, zigzag:29 } },
  { displayName:'DropInDave', scores:{ endless:1500, timetrial:50.2, zigzag:20 } },
];

/* ── STORAGE ──────────────────────────────────────────────── */
const DB_KEY   = 'letssurf_db_v3';
const SES_KEY  = 'letssurf_ses_v3';
const PREFS_KEY= 'letssurf_prefs_v3';
const loadDB   = ()=>{ try{return JSON.parse(localStorage.getItem(DB_KEY))||{users:[]}}catch{return{users:[]}} };
const saveDB   = d =>localStorage.setItem(DB_KEY,  JSON.stringify(d));
const loadSes  = ()=>{ try{return JSON.parse(localStorage.getItem(SES_KEY))}catch{return null} };
const saveSes  = u =>localStorage.setItem(SES_KEY, JSON.stringify(u));
const clearSes = ()=>localStorage.removeItem(SES_KEY);
const getUser  = (db,u)=>db.users.find(x=>x.username.toLowerCase()===u.toLowerCase());
const loadPrefs= ()=>{ try{return JSON.parse(localStorage.getItem(PREFS_KEY))||{}}catch{return{}} };
const savePrefs= p=>localStorage.setItem(PREFS_KEY,JSON.stringify(p));

/* ── STATE ────────────────────────────────────────────────── */
let user=null, prefs={};
let selectedMode='endless';
let loadoutBooster=null;   // booster id selected in loadout
let loadoutShields=1;      // shields going into run (always start with 1 free)
let raceActive=false, raceOpponent=null, raceInterval=null, raceMyScore=0;

/* ── BOOT ─────────────────────────────────────────────────── */
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
else boot();

function boot() {
  initAuthTabs();
  const ses=loadSes();
  if(ses) login(ses,true);
}

function ensurePrefs() {
  const D={
    gold:1200, gems:80,
    equippedChar:'classic', equippedBoard:'standard',
    ownedChars:['classic'], ownedBoards:['standard'],
    // booster inventory: { boosterId: count }
    boosters:{},
    // total shield stock
    shields:1,
  };
  Object.keys(D).forEach(k=>{ if(prefs[k]==null) prefs[k]=D[k]; });
  savePrefs(prefs);
}

/* ══════════════════════════════════════ AUTH ══════════════════════════════════════ */
function initAuthTabs() {
  qsa('.auth-tab').forEach(t=>t.addEventListener('click',()=>{
    qsa('.auth-tab').forEach(x=>x.classList.remove('active'));
    qsa('.auth-panel').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    qs('#tab-'+t.dataset.tab).classList.add('active');
  }));
  qs('#btn-guest-play').addEventListener('click',()=>{
    const name=qs('#guest-name').value.trim()||'Surfer'+Math.floor(Math.random()*9999);
    login({username:'guest_'+Date.now(),displayName:name,isGuest:true,friends:[],raceWins:0,gamesPlayed:0,earnedTrophies:[]});
  });
  qs('#guest-name').addEventListener('keydown',e=>{if(e.key==='Enter')qs('#btn-guest-play').click();});

  qs('#btn-signup').addEventListener('click',()=>{
    const u=qs('#signup-user').value.trim(),p=qs('#signup-pass').value,d=qs('#signup-display').value.trim()||u;
    const err=qs('#signup-error'); err.textContent='';
    if(u.length<3)               return err.textContent='Username must be 3+ chars.';
    if(p.length<8)               return err.textContent='Password must be 8+ chars.';
    if(!/^[a-zA-Z0-9_]+$/.test(u)) return err.textContent='Letters, numbers, _ only.';
    const db=loadDB();
    if(getUser(db,u))            return err.textContent='Username taken.';
    const nu={username:u,password:p,displayName:d,isGuest:false,friends:[],raceWins:0,gamesPlayed:0,earnedTrophies:[],scores:{endless:0,timetrial:-1,zigzag:0}};
    db.users.push(nu); saveDB(db); login(nu);
  });

  qs('#btn-login').addEventListener('click',()=>{
    const u=qs('#login-user').value.trim(),p=qs('#login-pass').value;
    const err=qs('#login-error'); err.textContent='';
    const db=loadDB(); const found=getUser(db,u);
    if(!found)             return err.textContent='User not found.';
    if(found.password!==p) return err.textContent='Incorrect password.';
    login(found);
  });
}

function login(u,fromSes=false) {
  user={...u};
  prefs=loadPrefs();
  ensurePrefs();
  if(!user.isGuest) saveSes(user);
  qs('#auth-gate').style.display='none';
  qs('#game-shell').classList.remove('hidden');
  document.body.classList.add('online-active');
  updateHUD();
  initNav();
  initShop();
  initFriends();
  initLeaderboard();
  initModeCards();
  initRace();
  initSettings();
  initSettingsScreen();
  hookScores();
  renderTrophies();
  if(!fromSes) checkTrophies();
}

/* ══════════════════════════════════════ HUD ══════════════════════════════════════ */
function updateHUD() {
  qs('#hud-avatar').textContent   = (user.displayName||user.username)[0].toUpperCase();
  qs('#hud-username').textContent = user.displayName||user.username;
  qs('#settings-username').textContent = user.displayName||user.username;
  const tag=qs('#hud-tag');
  if(tag){ tag.textContent=user.isGuest?'GUEST':'MEMBER'; tag.className=user.isGuest?'tag-guest':'tag-member'; }
  updateCurrencyDisplay();
  updateTrophyCount();
}
function updateCurrencyDisplay() {
  qs('#currency-gold').textContent = fmtNum(prefs.gold);
  qs('#currency-gems').textContent = fmtNum(prefs.gems);
}
function updateTrophyCount() {
  qs('#hud-trophy-num').textContent = (user.earnedTrophies||[]).length;
}

/* ══════════════════════════════════════ NAV ══════════════════════════════════════ */
function initNav() {
  qsa('.nav-btn').forEach(btn=>btn.addEventListener('click',()=>switchScreen(btn.dataset.screen)));
  qs('#buy-gold-btn').addEventListener('click',()=>showToast('Gold is earned by playing! Complete runs for rewards.'));
  qs('#buy-gems-btn').addEventListener('click',()=>{ switchScreen('shop'); activateShopTab('gems'); });
}

function switchScreen(name) {
  qsa('.screen').forEach(s=>s.classList.remove('active'));
  qsa('.nav-btn').forEach(b=>b.classList.remove('active'));
  qs('#screen-'+name).classList.add('active');
  qs('.nav-btn[data-screen="'+name+'"]').classList.add('active');
  if(name==='trophies')       renderTrophies();
  if(name==='ranks')          renderLeaderboard('endless');
  if(name==='friends')        renderFriends();
  if(name==='shop')           renderShop();
  if(name==='settings-screen') initSettingsScreen();
}

/* ══════════════════════════════════════ MODE CARDS ══════════════════════════════════════ */
function initModeCards() {
  qsa('.mode-card').forEach(card=>{
    card.addEventListener('click',()=>{
      qsa('.mode-card').forEach(c=>c.classList.remove('selected'));
      card.classList.add('selected');
      selectedMode=card.dataset.mode;
      const labels={endless:'Endless Mode',trophies:'Trophy Road',zigzag:'Zig Zag Mode',timetrial:'Time Trial'};
      qs('#selected-mode-label').textContent=labels[selectedMode]||selectedMode;
    });
  });
  qs('.mode-card[data-mode="endless"]').classList.add('selected');
  qs('#big-play-btn').addEventListener('click',openLoadout);
  qs('#play-character-preview').addEventListener('click',()=>{ switchScreen('shop'); activateShopTab('characters'); });
  qs('#play-board-preview').addEventListener('click',     ()=>{ switchScreen('shop'); activateShopTab('boards'); });
  updatePlayPreviews();
}

function updatePlayPreviews() {
  const char =CHARACTERS.find(c=>c.id===prefs.equippedChar) ||CHARACTERS[0];
  const board =BOARDS.find(b=>b.id===prefs.equippedBoard)   ||BOARDS[0];
  qs('#play-char-icon').textContent  = char.icon;
  qs('#play-char-name').textContent  = char.name;
  qs('#play-board-icon').textContent = board.icon;
  qs('#play-board-name').textContent = board.name;
}

/* ══════════════════════════════════════
   LOADOUT MODAL
══════════════════════════════════════ */
function openLoadout() {
  loadoutBooster = null;
  loadoutShields = 1; // always 1 free shield
  renderLoadout();
  qs('#loadout-modal').classList.remove('hidden');
}

function renderLoadout() {
  // Shields
  qs('#loadout-shield-count').textContent = loadoutShields;
  qs('#loadout-shield-stock').textContent = `Stock: ${prefs.shields} available`;

  // Booster picker
  const grid = qs('#loadout-booster-grid');
  grid.innerHTML='';
  BOOSTERS.forEach(b=>{
    const owned = prefs.boosters[b.id]||0;
    const selected = loadoutBooster===b.id;
    const card=document.createElement('div');
    card.className='loadout-booster-card'+(selected?' selected':'')+(owned===0?' empty':'');
    card.innerHTML=`
      <div class="lb-icon" style="color:${b.color}">${b.icon}</div>
      <div class="lb-name">${b.name}</div>
      <div class="lb-stock">${owned>0?`x${owned} owned`:'None'}</div>
      ${owned===0?`<div class="lb-buy-hint">🪙${b.price} to buy</div>`:''}
    `;
    card.addEventListener('click',()=>{
      if(owned===0){ openBuyBooster(b); return; }
      loadoutBooster = selected ? null : b.id;
      renderLoadout();
    });
    grid.appendChild(card);
  });

  // Shield buy row
  const shieldRow=qs('#loadout-shield-buy');
  shieldRow.innerHTML='';
  SHIELD_TIERS.forEach(t=>{
    const btn=document.createElement('button');
    btn.className='shield-buy-btn cr-btn small';
    btn.innerHTML=`${t.icon} ${t.label} <span class="shield-price">🪙${t.price}</span>`;
    btn.addEventListener('click',()=>buyShields(t));
    shieldRow.appendChild(btn);
  });

  // Summary
  const boosterName = loadoutBooster ? BOOSTERS.find(b=>b.id===loadoutBooster)?.name : 'None';
  qs('#loadout-summary-booster').textContent = boosterName;
  qs('#loadout-summary-shields').textContent = loadoutShields;
}

function openBuyBooster(b) {
  qs('#loadout-modal').classList.add('hidden');
  qs('#skin-modal-icon').textContent = b.icon;
  qs('#skin-modal-name').textContent = b.name;
  qs('#skin-modal-desc').textContent = b.effect;
  qs('#skin-modal-price').innerHTML  = `<span class="price-gold">🪙 ${b.price} gold per charge</span>`;
  qs('#skin-modal-rarity').textContent = '';
  qs('#skin-modal').classList.remove('hidden');
  qs('#skin-modal-buy').onclick=()=>{
    if(prefs.gold<b.price){ showToast('Not enough gold!'); return; }
    prefs.gold-=b.price;
    prefs.boosters[b.id]=(prefs.boosters[b.id]||0)+1;
    savePrefs(prefs); updateCurrencyDisplay();
    qs('#skin-modal').classList.add('hidden');
    showToast(`${b.icon} ${b.name} added to inventory!`);
    openLoadout();
  };
}

function buyShields(tier) {
  if(prefs.gold<tier.price){ showToast('Not enough gold!'); return; }
  if(loadoutShields>=MAX_SHIELDS){ showToast(`Max ${MAX_SHIELDS} shields per run!`); return; }
  const canAdd=Math.min(tier.count, MAX_SHIELDS-loadoutShields);
  const actualCost=Math.round(tier.price*(canAdd/tier.count));
  prefs.gold-=actualCost;
  loadoutShields+=canAdd;
  savePrefs(prefs); updateCurrencyDisplay();
  renderLoadout();
}

/* ══════════════════════════════════════
   SHOP
══════════════════════════════════════ */
function initShop() {
  qsa('.shop-tab').forEach(tab=>tab.addEventListener('click',()=>activateShopTab(tab.dataset.stab)));
  qs('#skin-modal-close').addEventListener('click',()=>qs('#skin-modal').classList.add('hidden'));
  qs('#loadout-modal-close').addEventListener('click',()=>qs('#loadout-modal').classList.add('hidden'));
  qs('#loadout-play-btn').addEventListener('click',()=>{
    // Consume booster charge
    if(loadoutBooster){
      prefs.boosters[loadoutBooster]=Math.max(0,(prefs.boosters[loadoutBooster]||1)-1);
      savePrefs(prefs);
    }
    qs('#loadout-modal').classList.add('hidden');
    qsa('.screen').forEach(s=>s.classList.remove('active'));
    qsa('.nav-btn').forEach(b=>b.classList.remove('active'));
    qs('.nav-btn[data-screen="battle"]').classList.add('active');
    showToast('🏄 Go! Double-tap to activate your booster!');
  });
}

function activateShopTab(stab) {
  qsa('.shop-tab').forEach(t=>t.classList.toggle('active',t.dataset.stab===stab));
  qsa('.shop-panel').forEach(p=>p.classList.toggle('active',p.id==='stab-'+stab));
  renderShop();
}

function renderShop(defaultTab) {
  if(defaultTab) activateShopTab(defaultTab);
  renderShopGrid('character-grid', CHARACTERS, 'char');
  renderShopGrid('board-grid',     BOARDS,     'board');
  renderBoosterShop();
  renderBundles();
  renderGemPacks();
}

function renderShopGrid(gridId, items, type) {
  const grid=qs('#'+gridId); if(!grid) return;
  grid.innerHTML='';
  const owned   =type==='char'?prefs.ownedChars:prefs.ownedBoards;
  const equipped=type==='char'?prefs.equippedChar:prefs.equippedBoard;

  // Group by rarity
  const order=['common','rare','epic','legendary'];
  const sorted=[...items].sort((a,b)=>order.indexOf(a.rarity)-order.indexOf(b.rarity));

  sorted.forEach(item=>{
    const isOwned   =owned.includes(item.id);
    const isEquipped=equipped===item.id;
    const div=document.createElement('div');
    div.className='shop-item'+(isEquipped?' equipped':isOwned?' owned':'');

    const rarityColors={common:'#78909c',rare:'#42a5f5',epic:'#ab47bc',legendary:'#ffd54f'};
    const currencyLabel={
      free: '<span class="price-free">FREE</span>',
      gold: `<span class="price-gold">🪙 ${fmtNum(item.price)}</span>`,
      gems: `<span class="price-gem">💎 ${item.price}</span>`,
    };

    div.innerHTML=`
      <div class="shop-item-rarity rarity-${item.rarity}">${item.rarity.toUpperCase()}</div>
      <div class="shop-item-icon">${item.icon}</div>
      <div class="shop-item-name">${esc(item.name)}</div>
      ${isEquipped
        ? '<div class="shop-item-status equipped-label">✓ Equipped</div>'
        : isOwned
          ? '<div class="shop-item-status owned-label">Tap to Equip</div>'
          : `<div class="shop-item-price">${currencyLabel[item.currency]}</div>`}
    `;
    div.addEventListener('click',()=>onShopItemClick(item,type,isOwned,isEquipped));
    grid.appendChild(div);
  });
}

function onShopItemClick(item,type,isOwned,isEquipped) {
  if(isEquipped) return;
  if(isOwned){ equipItem(item,type); renderShop(); updatePlayPreviews(); return; }

  qs('#skin-modal-icon').textContent   = item.icon;
  qs('#skin-modal-name').textContent   = item.name;
  qs('#skin-modal-desc').textContent   = item.desc;
  qs('#skin-modal-rarity').textContent = item.rarity.toUpperCase();
  qs('#skin-modal-rarity').className   = 'skin-modal-rarity rarity-badge-'+item.rarity;

  if(item.currency==='free') {
    qs('#skin-modal-price').innerHTML='<span class="price-free">FREE</span>';
    qs('#skin-modal-buy').textContent='Unlock';
  } else if(item.currency==='gems') {
    qs('#skin-modal-price').innerHTML=`<span class="price-gem">💎 ${item.price} Gems</span>`;
    qs('#skin-modal-buy').textContent='Buy with Gems';
  } else {
    qs('#skin-modal-price').innerHTML=`<span class="price-gold">🪙 ${fmtNum(item.price)} Gold</span>`;
    qs('#skin-modal-buy').textContent='Buy with Gold';
  }

  // Gem lock warning for non-gem items
  const gemOnly = item.currency==='gems';
  qs('#skin-modal-gem-note').textContent = gemOnly
    ? '💎 Legendary items require Gems. Buy Gems in the Shop.' : '';

  qs('#skin-modal').classList.remove('hidden');
  qs('#skin-modal-buy').onclick=()=>purchaseItem(item,type);
}

function purchaseItem(item,type) {
  if(item.currency==='free') {
    // just unlock
  } else if(item.currency==='gems') {
    if(prefs.gems<item.price){ showToast('Not enough 💎 Gems! Buy more in Shop → Gems.'); qs('#skin-modal').classList.add('hidden'); return; }
    prefs.gems-=item.price;
  } else {
    if(item.rarity==='legendary'){ showToast('Legendary skins need 💎 Gems!'); qs('#skin-modal').classList.add('hidden'); return; }
    if(prefs.gold<item.price){ showToast('Not enough 🪙 Gold! Play more games to earn gold.'); qs('#skin-modal').classList.add('hidden'); return; }
    prefs.gold-=item.price;
  }
  if(type==='char') prefs.ownedChars.push(item.id);
  else              prefs.ownedBoards.push(item.id);
  equipItem(item,type);
  savePrefs(prefs); updateCurrencyDisplay();
  qs('#skin-modal').classList.add('hidden');
  showToast(`${item.icon} ${item.name} unlocked!`);
  renderShop(); updatePlayPreviews();
}

function equipItem(item,type) {
  if(type==='char') prefs.equippedChar =item.id;
  else              prefs.equippedBoard=item.id;
  savePrefs(prefs);
}

function renderBoosterShop() {
  const grid=qs('#booster-grid'); if(!grid) return;
  grid.innerHTML='';
  BOOSTERS.forEach(b=>{
    const owned=prefs.boosters[b.id]||0;
    const card=document.createElement('div');
    card.className='booster-shop-card';
    card.innerHTML=`
      <div class="bsc-icon" style="color:${b.color}">${b.icon}</div>
      <div class="bsc-name">${b.name}</div>
      <div class="bsc-desc">${b.desc}</div>
      <div class="bsc-effect">${b.effect}</div>
      <div class="bsc-footer">
        <div class="bsc-stock">Owned: <strong>${owned}</strong></div>
        <button class="bsc-buy cr-btn orange small">🪙 ${b.price}</button>
      </div>
    `;
    card.querySelector('.bsc-buy').addEventListener('click',()=>{
      if(prefs.gold<b.price){ showToast('Not enough gold!'); return; }
      if(owned>=b.maxStack){ showToast(`Max ${b.maxStack} of this booster.`); return; }
      prefs.gold-=b.price;
      prefs.boosters[b.id]=(prefs.boosters[b.id]||0)+1;
      savePrefs(prefs); updateCurrencyDisplay();
      renderBoosterShop();
      showToast(`${b.icon} ${b.name} x1 added!`);
    });
    grid.appendChild(card);
  });

  // Shield shop
  const shieldShop=qs('#shield-shop'); if(!shieldShop) return;
  shieldShop.innerHTML=`
    <div class="shield-shop-header">
      <span>🛡️ Shields</span>
      <span class="shield-stock-label">Stock: <strong>${prefs.shields}</strong> / ${MAX_SHIELDS}</span>
    </div>
    <p class="shield-shop-desc">Each shield absorbs one crash and respawns you. Stacks up to ${MAX_SHIELDS} in your inventory. Add more before each run in the Loadout screen.</p>
  `;
  const shieldRow=document.createElement('div');
  shieldRow.className='shield-buy-row';
  SHIELD_TIERS.forEach(t=>{
    const btn=document.createElement('button');
    btn.className='cr-btn orange small';
    btn.innerHTML=`${t.label}<br><span style="font-size:11px;opacity:.8">🪙 ${t.price}</span>`;
    btn.addEventListener('click',()=>{
      if(prefs.gold<t.price){ showToast('Not enough gold!'); return; }
      if(prefs.shields>=MAX_SHIELDS){ showToast(`Already at max ${MAX_SHIELDS} shields!`); return; }
      const add=Math.min(t.count,MAX_SHIELDS-prefs.shields);
      const cost=Math.round(t.price*(add/t.count));
      prefs.gold-=cost;
      prefs.shields+=add;
      savePrefs(prefs); updateCurrencyDisplay();
      renderBoosterShop();
      showToast(`🛡️ +${add} Shield${add>1?'s':''} added!`);
    });
    shieldRow.appendChild(btn);
  });
  shieldShop.appendChild(shieldRow);
}

function renderBundles() {
  const list=qs('#bundle-list'); if(!list) return;
  list.innerHTML='';
  BUNDLES.forEach(b=>{
    const card=document.createElement('div');
    card.className='bundle-card'+(b.hot?' hot':'');
    card.innerHTML=`
      <div class="bundle-icons">${b.icons}</div>
      <div class="bundle-info">
        <div class="bundle-name">${esc(b.name)}</div>
        <div class="bundle-desc">${esc(b.desc)}</div>
      </div>
      <div class="bundle-price">💎 ${b.price}</div>
    `;
    card.addEventListener('click',()=>{
      if(prefs.gems<b.price){ showToast('Not enough 💎 Gems! Buy more below.'); return; }
      showToast('Bundle purchases coming soon!');
    });
    list.appendChild(card);
  });
}

function renderGemPacks() {
  const list=qs('#gem-pack-list'); if(!list) return;
  list.innerHTML='';
  GEM_PACKS.forEach(p=>{
    const card=document.createElement('div');
    card.className='gem-pack-card'+(p.popular?' popular':'');
    card.innerHTML=`
      ${p.popular?'<div class="gem-pack-badge">BEST VALUE</div>':''}
      <div class="gem-pack-icon">${p.icon}</div>
      <div class="gem-pack-label">${p.label}</div>
      <div class="gem-pack-amount">${p.gems} 💎</div>
      ${p.bonus?`<div class="gem-pack-bonus">${p.bonus}</div>`:''}
      <button class="gem-pack-buy cr-btn orange">${p.price}</button>
    `;
    card.querySelector('.gem-pack-buy').addEventListener('click',()=>{
      // Simulate purchase — in production hook to payment gateway
      prefs.gems+=p.gems+(p.bonus?parseInt(p.bonus)||0:0);
      savePrefs(prefs); updateCurrencyDisplay();
      showToast(`💎 ${p.gems} Gems added! (Demo mode)`);
      renderGemPacks();
    });
    list.appendChild(card);
  });
}

/* ══════════════════════════════════════ TROPHIES ══════════════════════════════════════ */
function renderTrophies() {
  if(!user) return;
  if(!user.earnedTrophies) user.earnedTrophies=[];
  const scores=getScores();
  const earned=user.earnedTrophies.length, total=TROPHIES.length;
  const xp=TROPHIES.filter(t=>user.earnedTrophies.includes(t.id)).reduce((s,t)=>s+t.xp,0);
  qs('#trophy-earned-count').textContent=earned;
  qs('#trophy-total-count').textContent=total;
  qs('#trophy-xp').textContent=xp;
  qs('#trophy-progress-fill').style.width=(total?earned/total*100:0)+'%';
  updateTrophyCount();
  const list=qs('#trophy-list'); list.innerHTML='';
  [...new Set(TROPHIES.map(t=>t.cat))].forEach(cat=>{
    const cd=document.createElement('div'); cd.className='trophy-category'; cd.textContent=cat;
    list.appendChild(cd);
    TROPHIES.filter(t=>t.cat===cat).forEach(t=>{
      const unlocked=user.earnedTrophies.includes(t.id);
      const el=document.createElement('div');
      el.className='trophy-item '+(unlocked?'unlocked':'locked');
      el.innerHTML=`<div class="trophy-icon">${t.icon}</div><div class="trophy-body"><div class="trophy-name">${esc(t.name)}</div><div class="trophy-desc">${esc(t.desc)}</div></div><div class="trophy-xp">+${t.xp}XP</div><div class="${unlocked?'trophy-check':'trophy-lock'}">${unlocked?'✓':'🔒'}</div>`;
      list.appendChild(el);
    });
  });
}

function checkTrophies() {
  if(!user||!user.earnedTrophies) return;
  const scores=getScores(), newly=[];
  TROPHIES.forEach(t=>{
    if(user.earnedTrophies.includes(t.id)) return;
    try{ if(t.check(scores,user)){ user.earnedTrophies.push(t.id); newly.push(t); } }catch{}
  });
  if(newly.length){ persistUser(); newly.forEach((t,i)=>setTimeout(()=>showTrophyToast(t),i*2800)); }
}

function showTrophyToast(t) {
  qs('#trophy-toast-name').textContent=t.name;
  qs('#trophy-toast-icon').textContent=t.icon;
  const toast=qs('#trophy-toast');
  toast.classList.remove('hidden');
  setTimeout(()=>toast.classList.add('hidden'),4000);
  updateTrophyCount();
}

/* ══════════════════════════════════════ FRIENDS ══════════════════════════════════════ */
function initFriends() {
  qs('#friend-add-btn').addEventListener('click',addFriend);
  qs('#friend-add-input').addEventListener('keydown',e=>{if(e.key==='Enter')addFriend();});
  updateFriendsBadge();
}

function addFriend() {
  const input=qs('#friend-add-input'),msg=qs('#friend-add-msg');
  const target=input.value.trim(); msg.className='panel-msg'; msg.textContent='';
  if(!target) return;
  if(user.isGuest){ msg.className='panel-msg error'; msg.textContent='Sign up to add friends!'; return; }
  if(target.toLowerCase()===user.username.toLowerCase()){ msg.className='panel-msg error'; msg.textContent="That's you!"; return; }
  const db=loadDB(),found=getUser(db,target);
  if(!found){ msg.className='panel-msg error'; msg.textContent='User not found.'; return; }
  if(!user.friends) user.friends=[];
  if(user.friends.some(f=>f.toLowerCase()===target.toLowerCase())){ msg.className='panel-msg error'; msg.textContent='Already friends!'; return; }
  user.friends.push(found.username);
  persistUser(); input.value='';
  msg.className='panel-msg success'; msg.textContent=`✔ Added ${found.displayName||found.username}!`;
  checkTrophies(); updateFriendsBadge(); renderFriends();
  qs('#race-challenge-card').classList.remove('hidden');
}

function updateFriendsBadge() {
  const count=(user.friends||[]).length+(user.isGuest?DEMO_FRIENDS.filter(f=>f.online).length:0);
  const badge=qs('#friends-badge');
  if(count>0){badge.classList.remove('hidden');badge.textContent=count;}else badge.classList.add('hidden');
}

function renderFriends() {
  const onlineEl=qs('#friends-online-list'),allEl=qs('#friends-all-list'),emptyEl=qs('#friends-empty');
  onlineEl.innerHTML=''; allEl.innerHTML='';
  let friends=user.isGuest?DEMO_FRIENDS.map(f=>({...f})):[];
  if(!user.isGuest){ const db=loadDB(); (user.friends||[]).forEach(uname=>{ const u=getUser(db,uname); if(u) friends.push({username:u.username,displayName:u.displayName||u.username,online:Math.random()>.5,score:(u.scores||{}).endless||0}); }); }
  if(!friends.length){ emptyEl.classList.remove('hidden'); return; }
  emptyEl.classList.add('hidden');
  friends.filter(f=>f.online).forEach(f=>onlineEl.appendChild(makeFriendRow(f)));
  if(!friends.filter(f=>f.online).length) onlineEl.innerHTML='<div style="font-size:12px;color:rgba(255,255,255,.3);padding:6px 0">No friends online</div>';
  friends.filter(f=>!f.online).forEach(f=>allEl.appendChild(makeFriendRow(f)));
  if(friends.length) qs('#race-challenge-card').classList.remove('hidden');
}

function makeFriendRow(f) {
  const row=document.createElement('div');
  row.className='friend-row'+(f.online?' friend-online':'');
  row.innerHTML=`<div class="friend-avatar">${(f.displayName||f.username)[0].toUpperCase()}</div><div class="friend-name">${esc(f.displayName||f.username)}</div><div class="friend-score">🏆${f.score}</div><div class="friend-status-dot"></div>${f.online?`<button class="friend-race-btn">Race</button>`:''}`;
  if(f.online) row.querySelector('.friend-race-btn').addEventListener('click',()=>startRaceInvite(f));
  return row;
}

/* ══════════════════════════════════════ LEADERBOARD ══════════════════════════════════════ */
function initLeaderboard() {
  qsa('.lb-tab').forEach(tab=>tab.addEventListener('click',()=>{
    qsa('.lb-tab').forEach(t=>t.classList.remove('active')); tab.classList.add('active');
    renderLeaderboard(tab.dataset.mode);
  }));
}

function renderLeaderboard(mode) {
  const list=qs('#lb-list'); list.innerHTML='';
  const db=loadDB(), my=getScores();
  const entries=LB_SEEDS.map(s=>({displayName:s.displayName,score:s.scores[mode],isMe:false}));
  db.users.forEach(u=>{ const sc=(u.scores||{})[mode]||(mode==='timetrial'?-1:0); if(mode==='timetrial'?sc>0:sc>0) entries.push({displayName:u.displayName||u.username,score:sc,isMe:u.username===user?.username}); });
  const myScore=mode==='timetrial'?my.timetrial:my[mode];
  if(!db.users.some(u=>u.username===user?.username)&&myScore>0) entries.push({displayName:user?.displayName||'You',score:myScore,isMe:true});
  mode==='timetrial'?entries.sort((a,b)=>a.score-b.score):entries.sort((a,b)=>b.score-a.score);
  entries.slice(0,20).forEach((e,i)=>{ const rank=i+1; const sym=rank===1?'🥇':rank===2?'🥈':rank===3?'🥉':rank;
    const sc=mode==='timetrial'?e.score.toFixed(1)+'s':mode==='zigzag'?e.score+' gates':e.score+'m';
    const row=document.createElement('div'); row.className='lb-row'+(e.isMe?' lb-you':'');
    row.innerHTML=`<div class="lb-rank${rank<=3?' lb-rank-'+rank:''}">${sym}</div><div class="lb-name">${esc(e.displayName)}${e.isMe?'<em style="font-size:10px;opacity:.5"> (you)</em>':''}</div><div class="lb-score">${sc}</div>`;
    list.appendChild(row);
  });
}

/* ══════════════════════════════════════ RACE ══════════════════════════════════════ */
function initRace() {
  qs('#mp-invite-btn').addEventListener('click',()=>{
    const online=user.isGuest?DEMO_FRIENDS.filter(f=>f.online):[];
    if(!online.length){ qs('#mp-status').textContent='No friends online.'; return; }
    startRaceInvite(online[0]);
  });
  qs('#invite-accept').addEventListener('click',acceptRace);
  qs('#invite-decline').addEventListener('click',()=>qs('#invite-toast').classList.add('hidden'));
}

function startRaceInvite(opponent) {
  raceOpponent=opponent;
  qs('#mp-room-info').textContent='Room: SURF-'+Math.random().toString(36).slice(2,6).toUpperCase();
  qs('#mp-status').textContent=`Invite sent to ${opponent.displayName}…`;
  setTimeout(()=>{ qs('#mp-status').textContent=`${opponent.displayName} accepted!`; setTimeout(beginRace,1000); },2000);
}

function acceptRace(){ qs('#invite-toast').classList.add('hidden'); beginRace(); }

function beginRace() {
  if(raceActive) return;
  raceActive=true; raceMyScore=0; let opScore=0;
  qs('#race-overlay').classList.remove('hidden');
  if(raceOpponent) qs('#race-opponent-name').textContent=raceOpponent.displayName;
  raceInterval=setInterval(()=>{
    const el=document.getElementById('score-text');
    if(el){ const p=parseInt(el.textContent.replace(/[^0-9]/g,''),10); if(!isNaN(p)) raceMyScore=p; }
    opScore=Math.max(0,Math.floor(raceMyScore*(0.8+Math.random()*.4)+Math.random()*30));
    qs('#race-score-you').textContent=raceMyScore;
    qs('#race-score-them').textContent=opScore;
    const tot=Math.max(raceMyScore,opScore,1);
    qs('#race-bar-you').style.width=Math.round(raceMyScore/tot*100)+'%';
    qs('#race-bar-them').style.width=Math.round(opScore/tot*100)+'%';
  },1000);
  setTimeout(endRace,90000);
}

function endRace() {
  if(!raceActive) return;
  raceActive=false; clearInterval(raceInterval);
  const myF=raceMyScore,themF=parseInt(qs('#race-score-them').textContent,10)||0,won=myF>=themF;
  if(won){ user.raceWins=(user.raceWins||0)+1; persistUser(); checkTrophies(); }
  const ov=qs('#race-overlay');
  ov.innerHTML=`<div style="text-align:center;width:100%;padding:4px 0"><div style="font-family:var(--font-d);font-size:22px;color:var(--gold-bright);margin-bottom:4px">${won?'🏆 You Win!':'😤 Try Again'}</div><div style="font-family:var(--font-b);font-size:13px;color:rgba(255,255,255,.6)">You: ${myF} | ${raceOpponent?.displayName||'Opponent'}: ${themF}</div></div>`;
  setTimeout(()=>{ ov.classList.add('hidden'); ov.innerHTML=`<div class="race-side"><div class="race-label">You</div><div class="race-score" id="race-score-you">0</div><div class="race-bar-wrap"><div class="race-bar" id="race-bar-you"></div></div></div><div id="race-vs">VS</div><div class="race-side"><div class="race-label" id="race-opponent-name">Opponent</div><div class="race-score" id="race-score-them">0</div><div class="race-bar-wrap"><div class="race-bar bar-them" id="race-bar-them"></div></div></div>`; },4000);
}

/* ══════════════════════════════════════ SETTINGS ══════════════════════════════════════ */
function initSettings() {
  qs('#hud-settings-btn').addEventListener('click',()=>qs('#settings-drawer').classList.remove('hidden'));
  qs('#settings-close').addEventListener('click',()=>qs('#settings-drawer').classList.add('hidden'));
  qs('#settings-logout').addEventListener('click',()=>{ clearSes(); location.reload(); });
}

/* ══════════════════════════════════════ SCORE HOOK ══════════════════════════════════════ */
function hookScores() {
  let last={endless:-99,zigzag:-99,timetrial:-99};
  setInterval(()=>{
    const s=getScores();
    if(s.endless!==last.endless||s.zigzag!==last.zigzag||s.timetrial!==last.timetrial){
      last={...s};
      user.gamesPlayed=(user.gamesPlayed||0)+1;
      const goldEarned=Math.floor(Math.random()*60)+30;
      prefs.gold+=goldEarned;
      savePrefs(prefs); updateCurrencyDisplay();
      if(!user.isGuest){ const db=loadDB(); const u=getUser(db,user.username); if(u){ u.scores=s; u.gamesPlayed=user.gamesPlayed; u.raceWins=user.raceWins||0; u.earnedTrophies=user.earnedTrophies||[]; saveDB(db); } }
      checkTrophies();
    }
  },3000);
}

function getScores() {
  try{ const r=JSON.parse(localStorage.getItem('surfstats'))||{}; return{endless:r.endless_bestScore||0,timetrial:r.timetrial_bestScore||-1,zigzag:r.zigzag_bestScore||0}; }
  catch{ return{endless:0,timetrial:-1,zigzag:0}; }
}

function persistUser() {
  if(user.isGuest) return;
  const db=loadDB(); const idx=db.users.findIndex(u=>u.username.toLowerCase()===user.username.toLowerCase());
  if(idx>=0){ db.users[idx]={...db.users[idx],...user}; saveDB(db); } saveSes(user);
}


/* ══════════════════════════════════════
   SETTINGS SCREEN
   Wires theme, mode, high-vis, speed, share, reset,
   how-to-play, and syncs with the game engine via
   the hamburger menu React store (surfstats localStorage)
══════════════════════════════════════ */
function initSettingsScreen() {
  // Populate account block
  const av = qs("#sg-avatar");
  if(av){ av.textContent=(user.displayName||user.username)[0].toUpperCase(); }
  const un = qs("#sg-username"); if(un) un.textContent=user.displayName||user.username;
  const tg = qs("#sg-tag");
  if(tg){ tg.textContent=user.isGuest?"GUEST":"MEMBER"; tg.className=user.isGuest?"tag-guest":"tag-member"; }

  // Load current surfstats
  const stats = getSurfStats();

  // Theme toggle
  const themeBtns = qsa("#theme-toggle .stg-btn");
  themeBtns.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.val === (stats.theme||"surf"));
    btn.addEventListener("click", () => {
      const val = btn.dataset.val;
      themeBtns.forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      saveSurfStat("theme", val);
      // Tell the game engine if it is listening
      try { window.dispatchEvent(new CustomEvent("surf-theme-change", {detail:{theme:val}})); } catch{}
      showToast(val==="surf"?"🌊 Surf theme active":"🎿 Ski theme active");
    });
  });

  // Mode toggle
  const modeBtns = qsa("#mode-toggle .stg-btn");
  modeBtns.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.val === (stats.lastSelectedMode||"endless"));
    btn.addEventListener("click", () => {
      const val = btn.dataset.val;
      modeBtns.forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      saveSurfStat("lastSelectedMode", val);
      try { window.dispatchEvent(new CustomEvent("surf-mode-change", {detail:{mode:val}})); } catch{}
      const names={endless:"Endless",timetrial:"Time Trial",zigzag:"Zig Zag"};
      showToast("🎮 Mode set to "+names[val]);
    });
  });

  // High visibility toggle
  const hvToggle = qs("#toggle-highvis");
  if(hvToggle){
    hvToggle.checked = !!stats.highVisibilityMode;
    hvToggle.addEventListener("change", () => {
      saveSurfStat("highVisibilityMode", hvToggle.checked);
      saveSurfStat("highVisibilityActive", hvToggle.checked);
      try { window.dispatchEvent(new CustomEvent("surf-highvis-change", {detail:{active:hvToggle.checked}})); } catch{}
      showToast(hvToggle.checked?"👁️ High visibility ON":"👁️ High visibility OFF");
    });
  }

  // Reduced speed toggle
  const rsToggle = qs("#toggle-speed");
  if(rsToggle){
    rsToggle.checked = !!stats.reducedSpeedMode;
    rsToggle.addEventListener("change", () => {
      saveSurfStat("reducedSpeedMode", rsToggle.checked);
      saveSurfStat("reducedSpeedActive", rsToggle.checked);
      try { window.dispatchEvent(new CustomEvent("surf-speed-change", {detail:{reduced:rsToggle.checked}})); } catch{}
      showToast(rsToggle.checked?"🐢 Reduced speed ON":"⚡ Normal speed ON");
    });
  }

  // Share link
  const shareBtn = qs("#sg-share-btn");
  if(shareBtn){
    shareBtn.addEventListener("click", () => {
      const link = "https://go.microsoft.com/fwlink/?linkid=2162539";
      if(navigator.clipboard){ navigator.clipboard.writeText(link).then(()=>showToast("🔗 Link copied!")).catch(()=>{}); }
      else { const ta=document.createElement("textarea"); ta.value=link; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); showToast("🔗 Link copied!"); }
    });
  }

  // Score share
  const scoreShareBtn = qs("#sg-score-share-btn");
  if(scoreShareBtn){
    scoreShareBtn.addEventListener("click", () => {
      const scores = getScores();
      const text = "I scored "+scores.endless+"m in Let's Surf! Can you beat me? https://go.microsoft.com/fwlink/?linkid=2162539";
      if(navigator.share){ navigator.share({title:"Let's Surf",text,url:"https://go.microsoft.com/fwlink/?linkid=2162539"}).catch(()=>{}); }
      else if(navigator.clipboard){ navigator.clipboard.writeText(text).then(()=>showToast("📤 Score copied to clipboard!")).catch(()=>{}); }
    });
  }

  // How to play expand
  const htpToggle = qs("#howtoplay-toggle");
  const htpContent = qs("#howtoplay-content");
  if(htpToggle && htpContent){
    htpToggle.addEventListener("click", () => {
      htpContent.classList.toggle("hidden");
      htpToggle.querySelector("span:last-child").textContent = htpContent.classList.contains("hidden") ? "›" : "‹";
    });
  }

  // Ranks shortcut
  const ranksLink = qs("#sg-ranks-link");
  if(ranksLink) ranksLink.addEventListener("click", ()=>switchScreen("ranks"));

  // Sign out
  const logoutBtn = qs("#sg-logout-btn");
  if(logoutBtn) logoutBtn.addEventListener("click", ()=>{ clearSes(); location.reload(); });

  // Reset stats
  const resetBtn = qs("#sg-reset-btn");
  if(resetBtn){
    resetBtn.addEventListener("click", () => {
      if(!confirm("Reset all stats and high scores? This cannot be undone.")) return;
      localStorage.removeItem("surfstats");
      showToast("🗑️ Stats reset.");
    });
  }
}

function getSurfStats() {
  try { return JSON.parse(localStorage.getItem("surfstats"))||{}; } catch { return {}; }
}

function saveSurfStat(key, value) {
  try {
    const stats = getSurfStats();
    stats[key] = value;
    localStorage.setItem("surfstats", JSON.stringify(stats));
  } catch{}
}

/* ══════════════════════════════════════ UTILS ══════════════════════════════════════ */
const qs  = sel => document.querySelector(sel);
const qsa = sel => document.querySelectorAll(sel);
const esc = s   => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const fmtNum = n=> n>=1000?(n/1000).toFixed(1).replace('.0','')+'k':String(n);

function showToast(msg) {
  qs('#trophy-toast-icon').textContent='💬';
  qs('#trophy-toast-title').textContent='';
  qs('#trophy-toast-name').textContent=msg;
  const t=qs('#trophy-toast'); t.classList.remove('hidden');
  setTimeout(()=>t.classList.add('hidden'),3500);
}

})();
