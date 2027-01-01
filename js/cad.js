const OWNER_ID = '1297641799996932120';
const BACKUP_OWNER_ID = '1154719450755498006';
const RTO_CHANNEL_ID = '1576107822456774766';
const FIREBASE_DB_URL = 'https://' + 'jsfr-cad-default-rtdb' + '.' + 'firebaseio' + '.' + 'com' + '/' + '.json';

const DEFAULT_CONFIG = {
  clientId: '1588259801350012930',
  guildId: '1005565047944269906',
  webhookUrl: '',
  ownerRoles: ['1574180386714558715', '1574184718071767120'],
  rankRoles: [
    { roleId: '1574184812338487447', dept: 'SCSO', group: 'Command Staff', rank: 'Sarasota County Sheriff' },
    { roleId: '1574185024373395507', dept: 'SCSO', group: 'Supervisors', rank: 'SCSO Administrator' },
    { roleId: '1574184874355458120', dept: 'SCSO', group: 'Patrol Officers', rank: 'SCSO Officer' },
    { roleId: '1572589524268089375', dept: 'SCSO', group: 'Patrol Officers', rank: 'SCSO Deputy' },
    { roleId: '1574185125992726568', dept: 'SPD', group: 'Command Staff', rank: 'SPD Chief' },
    { roleId: '1574185177662488677', dept: 'SPD', group: 'Supervisors', rank: 'SPD Administrator' },
    { roleId: '1574185371674087605', dept: 'SPD', group: 'Patrol Officers', rank: 'SPD Officer' },
    { roleId: '1573525458841116763', dept: 'SPD', group: 'Patrol Officers', rank: 'SPD Officer' },
    { roleId: '1574188118347874375', dept: 'SCFD', group: 'Command Staff', rank: 'SCFD Chief' },
    { roleId: '1574187987288203294', dept: 'SCFD', group: 'Supervisors', rank: 'SCFD Administrator' },
    { roleId: '1574188055152033893', dept: 'SCFD', group: 'Patrol Officers', rank: 'SCFD Firefighter' },
    { roleId: '1573802834728853687', dept: 'SCFD', group: 'Patrol Officers', rank: 'SCFD Firefighter' },
    { roleId: '1574199696488927412', dept: 'FHP', group: 'Command Staff', rank: 'FHP Director' },
    { roleId: '1574199391810752613', dept: 'FHP', group: 'Supervisors', rank: 'FHP Administrator' },
    { roleId: '1574199469610639471', dept: 'FHP', group: 'Patrol Officers', rank: 'FHP Trooper' },
    { roleId: '1574199198931226626', dept: 'FHP', group: 'Patrol Officers', rank: 'FHP Trooper' }
  ]
};

const DEPTS = {
  FHP:  { short: 'FL Highway Patrol', name: 'Florida Highway Patrol', sub: 'Statewide Highway & Interstate Enforcement • Troop F' },
  SCSO: { short: 'Sarasota Sheriff', name: "Sarasota County Sheriff's Office", sub: 'County Law Enforcement • Sarasota County' },
  SPD:  { short: 'Sarasota PD', name: 'Sarasota Police Department', sub: 'City Patrol & Traffic Enforcement • Sarasota' },
  SCFD: { short: 'Sarasota Fire/EMS', name: 'Sarasota County Fire Department', sub: 'Fire Suppression, Rescue & ALS Medical Services' }
};

const DEPT_TABS = [['overview','Overview'],['roster','Roster'],['shifts','Shifts'],['leave','Leave'],['docs','Documents & Rules'],['logs','Logging']];

const TEN_CODES = [
  ['10-0','Disappeared'],['10-1','Frequency Change'],['10-3','Stop Transmitting'],['10-4','Affirmative'],
  ['10-5','Meal Break'],['10-6','Busy'],['10-7','Out of Service (Off-Duty)'],['10-8','In Service (Active Patrol)'],
  ['10-9','Repeat Last Transmission'],['10-10','Fight in Progress'],['10-11','Traffic Stop'],['10-12','Escort / Active Ride-Along in Progress'],
  ['10-13','Shots Fired'],['10-14','Welfare Check'],['10-15','Subject in Custody / Meet at Location'],['10-16','Stolen Vehicle'],
  ['10-17','Suspicious Person / Suspect Armed'],['10-20','Current Location'],['10-22','Disregard Last Assignment'],['10-23','Arrived on Scene'],
  ['10-24','Meet at Set Location'],['10-25','Domestic Dispute'],['10-26','Estimated Time of Arrival (ETA)'],['10-27',"Driver's License Validity Check"],
  ['10-28','Vehicle License Plate Check'],['10-30','Wanted Person Located'],['10-31','Not Wanted / No Active Warrants'],['10-32','Requesting Backup (Code 1,2,3)'],
  ['10-33','Wrap Scene Up / Clear the Area'],['10-41','Beginning Tour of Duty (Starting Shift)'],['10-42','Ending Tour of Duty (Ending Shift)'],['10-43','Requesting Information / Status Check'],
  ['10-50','Motor Vehicle Accident'],['10-51','Requesting Towing Service / DOT'],['10-52','Requesting EMS (Medical)'],['10-53','Requesting Fire Department'],
  ['10-60','Armed with a Gun'],['10-61','Armed with a Knife'],['10-62','Kidnapping'],['10-64','Sexual Assault'],
  ['10-65','Transporting Prisoner'],['10-66','Reckless Driving'],['10-68','Armed Robbery'],['10-70','Foot Pursuit'],
  ['10-71','Requesting a Supervisor to Scene'],['10-80','Vehicle Pursuit'],['10-81','Active Supervisor On-Duty'],['10-90','Bank Alarm'],
  ['10-97','En Route to Call / Location'],['10-99','Officer in Distress/Down']
];

const CODE_RESPONSES = [['Code 1','No lights, no sirens'],['Code 2','Lights, no sirens'],['Code 3','Lights and sirens'],['Code 4','No units required'],['Code 5','Felony stop / High risk stop']];
const SIGNALS = [['Signal 11','Running Radar'],['Signal 100','Hold all but emergency traffic']];
const PHONETIC = [['A','Alpha'],['B','Bravo'],['C','Charlie'],['D','Delta'],['E','Echo'],['F','Foxtrot'],['G','Golf'],['H','Hotel'],['I','India'],['J','Juliet'],['K','Kilo'],['L','Lima'],['M','Mike'],['N','November'],['O','Oscar'],['P','Papa'],['Q','Qubec'],['R','Romeo'],['S','Sierra'],['T','Tango'],['U','Union'],['V','Victor'],['W','Whisky'],['X','X-ray'],['Y','Yankee'],['Z','Zebra']];

let savedLocal = {};
try { savedLocal = JSON.parse(localStorage.getItem('jsfr_live_v1') || '{}'); } catch (e) { savedLocal = {}; }

let state = {
  user: null,
  view: savedLocal.view || 'mdt',
  dept: savedLocal.dept || 'SCSO',
  subTab: savedLocal.subTab || 'overview',
  openDept: savedLocal.openDept || 'SCSO',
  myStatus: savedLocal.myStatus || '10-7 Off-Duty',
  inRTO: !!savedLocal.inRTO,
  signal100: !!savedLocal.signal100,
  config: { ...DEFAULT_CONFIG, ...(savedLocal.config || {}), clientId: DEFAULT_CONFIG.clientId, guildId: DEFAULT_CONFIG.guildId, ownerRoles: DEFAULT_CONFIG.ownerRoles, rankRoles: DEFAULT_CONFIG.rankRoles },
  admins: Array.isArray(savedLocal.admins) && savedLocal.admins.length ? savedLocal.admins : [{ name: 'JoJo (Website Owner)', discordId: OWNER_ID }],
  roster: Array.isArray(savedLocal.roster) ? savedLocal.roster : [],
  vehicles: Array.isArray(savedLocal.vehicles) && savedLocal.vehicles.length ? savedLocal.vehicles : [
    { plate: 'JSFR-901', owner: 'Marcus Vance', model: 'Black Dodge Charger', flag: '10-30 WANTED • 10-66 RECKLESS' },
    { plate: 'SWFL-204', owner: 'Elena Brooks', model: 'White Ford Explorer', flag: '10-31 VALID / CLEAN' }
  ],
  calls: Array.isArray(savedLocal.calls) ? savedLocal.calls : [],
  citations: Array.isArray(savedLocal.citations) ? savedLocal.citations : [],
  leaves: Array.isArray(savedLocal.leaves) ? savedLocal.leaves : [],
  docs: Array.isArray(savedLocal.docs) && savedLocal.docs.length ? savedLocal.docs : [
    { id: 1, dept: 'ALL', title: 'JSFR Emergency Services Standard Operating Procedures', category: 'General Rules', body: '1. Always remain in #RTO while clocked in (10-8).\n2. Use proper 10-Codes and phonetic alphabet on primary dispatch.\n3. Code 3 response requires lights and sirens with due regard at intersections.', author: 'JoJo (Owner)' }
  ],
  logs: Array.isArray(savedLocal.logs) ? savedLocal.logs : [],
  bolos: Array.isArray(savedLocal.bolos) ? savedLocal.bolos : [],
  rtoUsers: Array.isArray(savedLocal.rtoUsers) ? savedLocal.rtoUsers : []
};

let isSyncingFromCloud = false;
let lastCloudHash = '';

function getSharedPayload() {
  return {
    admins: state.admins || [],
    roster: state.roster || [],
    vehicles: state.vehicles || [],
    calls: state.calls || [],
    citations: state.citations || [],
    leaves: state.leaves || [],
    docs: state.docs || [],
    logs: (state.logs || []).slice(0, 60),
    bolos: state.bolos || [],
    signal100: !!state.signal100,
    rtoUsers: state.rtoUsers || [],
    webhookUrl: (state.config && state.config.webhookUrl) || ''
  };
}

async function pushCloudState() {
  if (isSyncingFromCloud) return;
  try {
    const raw = JSON.stringify(getSharedPayload());
    lastCloudHash = raw;
    await fetch(FIREBASE_DB_URL, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: raw });
  } catch (e) { console.error(e); }
}

async function pullCloudState(skipRender) {
  try {
    const res = await fetch(FIREBASE_DB_URL + '?t=' + Date.now());
    if (!res.ok) return;
    const data = await res.json();
    if (!data || typeof data !== 'object') return;
    const incomingHash = JSON.stringify(data);
    if (incomingHash === lastCloudHash) return;
    lastCloudHash = incomingHash;
    isSyncingFromCloud = true;
    if (Array.isArray(data.admins) && data.admins.length) state.admins = data.admins;
    if (Array.isArray(data.roster)) state.roster = data.roster;
    if (Array.isArray(data.vehicles) && data.vehicles.length) state.vehicles = data.vehicles;
    if (Array.isArray(data.calls)) state.calls = data.calls;
    if (Array.isArray(data.citations)) state.citations = data.citations;
    if (Array.isArray(data.leaves)) state.leaves = data.leaves;
    if (Array.isArray(data.docs) && data.docs.length) state.docs = data.docs;
    if (Array.isArray(data.logs)) state.logs = data.logs;
    if (Array.isArray(data.bolos)) state.bolos = data.bolos;
    if (typeof data.signal100 === 'boolean') state.signal100 = data.signal100;
    if (Array.isArray(data.rtoUsers)) state.rtoUsers = data.rtoUsers;
    if (data.webhookUrl) state.config.webhookUrl = data.webhookUrl;
    localStorage.setItem('jsfr_live_v1', JSON.stringify(state));
    isSyncingFromCloud = false;
    if (!skipRender && state.user) {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') window.render();
    }
  } catch (e) {
    isSyncingFromCloud = false;
  }
}

setInterval(() => { if (state.user) pullCloudState(false); }, 3000);

function save() {
  localStorage.setItem('jsfr_live_v1', JSON.stringify(state));
  pushCloudState();
}

function isAdmin() {
  if (!state.user) return false;
  const uid = String(state.user.discordId);
  return uid === OWNER_ID || uid === BACKUP_OWNER_ID || state.admins.some(a => String(a.discordId) === uid);
}

function isDeptLeader(deptCode) {
  if (isAdmin()) return true;
  if (!state.user) return false;
  const me = state.roster.find(r => String(r.discordId) === String(state.user.discordId) && r.dept === deptCode);
  return !!(me && (me.group === 'Command Staff' || me.group === 'Supervisors'));
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');
}
function getLiveShiftSec(u) { return u && u.onDuty && u.shiftStart ? Math.floor((Date.now() - u.shiftStart) / 1000) : 0; }

setInterval(() => {
  const tc = document.getElementById('mdtLiveClock');
  if (tc) tc.innerText = new Date().toTimeString().split(' ')[0];
  document.querySelectorAll('[data-shift-idx]').forEach(el => {
    const u = state.roster[parseInt(el.dataset.shiftIdx)];
    if (u) el.innerText = u.onDuty ? formatDuration(getLiveShiftSec(u)) : '00:00:00';
  });
  document.querySelectorAll('[data-total-idx]').forEach(el => {
    const u = state.roster[parseInt(el.dataset.totalIdx)];
    if (u) el.innerText = formatDuration((u.pastSeconds || 0) + getLiveShiftSec(u));
  });
}, 1000);

function sendHook(title, desc, color = 2466283) {
  if (!state.config.webhookUrl) return;
  fetch(state.config.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'JSFR MDT Dispatch', embeds: [{ title, description, color, timestamp: new Date().toISOString() }] }) }).catch(() => {});
}

async function syncDiscordServer(tok, userObj) {
  try {
    const url = 'https://discord.com' + '/api/users/@me/guilds/' + DEFAULT_CONFIG.guildId + '/member';
    const res = await fetch(url, { headers: { Authorization: 'Bearer ' + tok } });
    if (!res.ok) return;
    const member = await res.json();
    const roles = member.roles || [];
    const displayName = member.nick || userObj.username;
    userObj.username = displayName;

    if (DEFAULT_CONFIG.ownerRoles.some(r => roles.includes(r))) {
      if (!state.admins.some(a => String(a.discordId) === String(userObj.discordId))) {
        state.admins.push({ name: displayName + ' (ESS Command)', discordId: String(userObj.discordId) });
      }
    }

    const matched = DEFAULT_CONFIG.rankRoles.find(m => roles.includes(m.roleId));
    const existing = state.roster.find(r => String(r.discordId) === String(userObj.discordId));
    if (matched) {
      if (existing) {
        existing.name = displayName;
        existing.dept = matched.dept;
        existing.group = matched.group;
        existing.rank = matched.rank;
      } else {
        state.roster.push({
          name: displayName, discordId: String(userObj.discordId), dept: matched.dept,
          group: matched.group, rank: matched.rank, callsign: matched.dept + '-10',
          status: '10-7 Off-Duty', onDuty: false, shiftStart: null, pastSeconds: 0
        });
      }
    } else if (existing) {
      existing.name = displayName;
    }
  } catch (e) { console.error(e); }
}

async function handleOAuth() {
  if (!window.location.hash.includes('access_token=')) return;
  const tok = new URLSearchParams(window.location.hash.substring(1)).get('access_token');
  if (!tok) return;
  try {
    const u = await (await fetch('https://discord.com' + '/api/users/@me', { headers: { Authorization: 'Bearer ' + tok } })).json();
    if (u && u.id) {
      const userObj = { username: u.global_name || u.username, discordId: String(u.id), email: u.email || '' };
      await syncDiscordServer(tok, userObj);
      state.user = userObj;
      sessionStorage.setItem('jsfr_session', JSON.stringify(userObj));
      const prof = state.roster.find(r => String(r.discordId) === userObj.discordId);
      if (prof) {
        state.dept = prof.dept;
        state.openDept = prof.dept;
        state.view = 'dept';
        state.subTab = 'overview';
      } else {
        state.view = 'mdt';
      }
      save();
      history.replaceState(null, null, window.location.pathname);
    }
  } catch (e) { console.error(e); }
}

window.signIn = function() {
  const redir = encodeURIComponent(window.location.origin + window.location.pathname);
  const url = 'https://discord.com' + '/api/oauth2/authorize?client_id=' + DEFAULT_CONFIG.clientId + '&redirect_uri=' + redir + '&response_type=token&scope=identify%20email%20guilds%20guilds.members.read';
  window.location.assign(url);
};

window.signOut = function() {
  sessionStorage.removeItem('jsfr_session');
  state.user = null;
  window.render();
};

window.goNav = function(v) {
  state.view = v;
  localStorage.setItem('jsfr_live_v1', JSON.stringify(state));
  window.render();
};

window.clickDept = function(code) {
  state.view = 'dept';
  state.dept = code;
  state.openDept = code;
  state.subTab = 'overview';
  localStorage.setItem('jsfr_live_v1', JSON.stringify(state));
  window.render();
};

window.goDeptTab = function(code, tab) {
  state.view = 'dept';
  state.dept = code;
  state.openDept = code;
  state.subTab = tab;
  localStorage.setItem('jsfr_live_v1', JSON.stringify(state));
  window.render();
};

window.registerOfficer = function() {
  if (!state.user) return;
  const deptEl = document.getElementById('regDept');
  const callEl = document.getElementById('regCall');
  const dept = (deptEl && deptEl.value) || 'SCSO';
  const callsign = ((callEl && callEl.value) || '').trim().toUpperCase() || (dept + '-10');
  const existing = state.roster.find(r => String(r.discordId) === String(state.user.discordId));
  if (existing) {
    existing.dept = dept;
    existing.callsign = callsign;
  } else {
    state.roster.push({
      name: state.user.username, discordId: String(state.user.discordId), dept,
      group: 'Patrol Officers', rank: dept + ' Probationary', callsign,
      status: '10-7 Off-Duty', onDuty: false, shiftStart: null, pastSeconds: 0
    });
  }
  state.dept = dept;
  state.openDept = dept;
  state.view = 'dept';
  state.subTab = 'overview';
  state.logs.unshift({ user: state.user.username, dept, action: '10-41 REGISTERED', detail: 'Joined ' + dept + ' (' + callsign + ')', time: 'Just now' });
  sendHook('🆕 Officer Verified — [' + dept + ']', '**' + state.user.username + '** entered **' + DEPTS[dept].name + '** (`' + callsign + '`).', 3066993);
  save();
  window.render();
};

window.toggleRTO = function(openDiscord) {
  if (!state.user) return;
  state.inRTO = !state.inRTO;
  state.rtoUsers = (state.rtoUsers || []).filter(x => String(x.discordId) !== String(state.user.discordId));
  if (state.inRTO) {
    state.rtoUsers.push({ name: state.user.username, discordId: String(state.user.discordId), dept: state.dept });
  } else {
    const me = state.roster.find(r => String(r.discordId) === String(state.user.discordId));
    if (me && me.onDuty) {
      me.pastSeconds = (me.pastSeconds || 0) + getLiveShiftSec(me);
      me.shiftStart = null;
      me.onDuty = false;
      me.status = '10-42 / 10-7 Off-Duty';
      state.myStatus = '10-7 Off-Duty';
    }
  }
  state.logs.unshift({ user: state.user.username, dept: state.dept, action: state.inRTO ? 'RTO_JOINED' : 'RTO_LEFT', detail: state.inRTO ? 'Connected to #RTO' : 'Disconnected from #RTO', time: 'Just now' });
  save();
  window.render();
  if (state.inRTO && openDiscord) {
    window.location.href = 'discord://-/channels/' + DEFAULT_CONFIG.guildId + '/' + RTO_CHANNEL_ID;
  }
};

window.toggleSlider = function(idx) {
  const u = state.roster[idx];
  if (!u) return;
  if (!u.onDuty) {
    if (!state.inRTO) {
      alert('You must click "Join #RTO" first before starting a shift!');
      return;
    }
    u.onDuty = true;
    u.shiftStart = Date.now();
    u.status = '10-41 / 10-8 In Service';
    if (state.user && String(u.discordId) === String(state.user.discordId)) state.myStatus = '10-8 In Service';
  } else {
    u.pastSeconds = (u.pastSeconds || 0) + getLiveShiftSec(u);
    u.shiftStart = null;
    u.onDuty = false;
    u.status = '10-42 / 10-7 Off-Duty';
    if (state.user && String(u.discordId) === String(state.user.discordId)) {
      state.myStatus = '10-7 Off-Duty';
      state.inRTO = false;
      state.rtoUsers = (state.rtoUsers || []).filter(x => String(x.discordId) !== String(state.user.discordId));
    }
  }
  state.logs.unshift({ user: u.name, dept: u.dept, action: u.onDuty ? '10-41 CLOCK_IN' : '10-42 CLOCK_OUT', detail: u.callsign + ' • ' + u.status, time: 'Just now' });
  sendHook(u.onDuty ? '🟢 10-41 Tour Started — [' + u.dept + '] ' + u.callsign : '🔴 10-42 Tour Ended — [' + u.dept + '] ' + u.callsign, '**' + u.name + '** (' + u.rank + ') is now **' + u.status + '**', u.onDuty ? 1096065 : 15548997);
  save();
  window.render();
};

window.toggleMyShift = function() {
  if (!state.user) return;
  let me = state.roster.find(r => String(r.discordId) === String(state.user.discordId));
  if (!me) {
    me = { name: state.user.username, discordId: String(state.user.discordId), dept: state.dept || 'SCSO', group: 'Command Staff', rank: 'Command', callsign: '101', status: '10-7 Off-Duty', onDuty: false, shiftStart: null, pastSeconds: 0 };
    state.roster.push(me);
  }
  window.toggleSlider(state.roster.indexOf(me));
};

window.setStatus = function(st) {
  const isPanic = st.includes('10-99');
  const isOff = st.includes('10-7');
  if (!isOff && !isPanic && !state.inRTO) {
    alert('Click "Join #RTO" first before going on duty!');
    return;
  }
  state.myStatus = st;
  const me = state.roster.find(r => String(r.discordId) === String(state.user.discordId));
  if (me) {
    if (!isOff && !me.onDuty) { me.onDuty = true; me.shiftStart = Date.now(); }
    if (isOff && me.onDuty) { me.pastSeconds = (me.pastSeconds || 0) + getLiveShiftSec(me); me.shiftStart = null; me.onDuty = false; }
    me.status = st;
  }
  state.logs.unshift({ user: state.user.username, dept: state.dept, action: 'STATUS_UPDATE', detail: st, time: 'Just now' });
  if (isPanic) {
    state.signal100 = true;
    state.calls.unshift({ id: Math.floor(500 + Math.random() * 400), code: '10-99 OFFICER IN DISTRESS • ' + state.user.username, loc: 'SIGNAL 100 ACTIVE • ALL UNITS CODE 3', desc: 'Panic beacon triggered.' });
    sendHook('🚨 10-99 OFFICER IN DISTRESS/DOWN', '**' + state.user.username + '** triggered panic alert!', 15548997);
  } else {
    sendHook('📻 Status Update', '**' + state.user.username + '** is now **' + st + '**');
  }
  save();
  window.render();
};

window.editCallsign = function() {
  const me = state.roster.find(r => String(r.discordId) === String(state.user.discordId));
  const next = prompt('Enter your Callsign (e.g., 101 or 2B-14):', me ? me.callsign : '101');
  if (next && next.trim() && me) { me.callsign = next.trim().toUpperCase(); save(); window.render(); }
};
window.updateMyPostal = function() {
  const me = state.roster.find(r => String(r.discordId) === String(state.user.discordId));
  const next = prompt('Enter your current Postal / Location (e.g., Postal 204 • Tamiami Trail):', (me && me.postal) || 'Postal 104 • Downtown');
  if (next && next.trim()) {
    if (me) me.postal = next.trim();
    state.logs.unshift({ user: state.user.username, dept: state.dept, action: '10-20 LOCATION', detail: next.trim(), time: 'Just now' });
    save();
    window.render();
  }
};
window.addBolo = function() {
  const subject = prompt('BOLO Vehicle / Suspect (e.g., Red Mustang • Plate SWFL-88):');
  if (!subject || !subject.trim()) return;
  const reason = prompt('Offense / 10-Code (e.g., 10-68 Armed Robbery • Code 5):') || '10-30 Wanted Suspect';
  const id = Math.floor(100 + Math.random() * 899);
  state.bolos.unshift({ id, subject: subject.trim(), reason: reason.trim(), by: state.user.username });
  sendHook('🚨 NEW BOLO #' + id, '**Target:** ' + subject.trim() + '\n**Reason:** ' + reason.trim(), 15548997);
  save();
  window.render();
};
window.clearBolo = function(id) { state.bolos = state.bolos.filter(b => b.id !== id); save(); window.render(); };
window.addDoc = function() {
  if (!isDeptLeader(state.dept)) return;
  const title = document.getElementById('docTitle').value.trim();
  const category = document.getElementById('docCat').value.trim() || 'Department Rules';
  const body = document.getElementById('docBody').value.trim();
  if (!title || !body) return alert('Enter a Document Title and Rules/Content!');
  state.docs.unshift({ id: Date.now(), dept: state.dept, title, category, body, author: state.user.username });
  save();
  window.render();
};
window.deleteDoc = function(id) { if (isDeptLeader(state.dept)) { state.docs = state.docs.filter(d => d.id !== id); save(); window.render(); } };
window.lookupPlate = function() {
  const q = document.getElementById('ncicInput').value.trim().toUpperCase();
  const f = state.vehicles.find(v => v.plate.includes(q) || v.owner.toUpperCase().includes(q));
  document.getElementById('ncicOut').innerHTML = f ? '<div style="padding:12px;background:#16161b;border:1px solid #3f3f46;border-radius:8px;margin-top:10px;"><strong>' + f.plate + '</strong> — ' + f.model + '<br><span style="font-size:12px;color:#94a3b8;">Owner: ' + f.owner + '</span> • <span class="pill-code">' + f.flag + '</span></div>' : '<div style="padding:12px;color:#71717a;font-size:13px;">No record found for "' + q + '".</div>';
};
window.addCall = function() {
  const code = document.getElementById('cCode').value.trim().toUpperCase(), loc = document.getElementById('cLoc').value.trim(), desc = document.getElementById('cDesc').value.trim();
  if (!code || !loc) return;
  const id = Math.floor(100 + Math.random() * 899);
  state.calls.unshift({ id, code, loc, desc });
  sendHook('🚨 NEW CALL #' + id + ' — ' + code, '**Location:** ' + loc + '\n**Details:** ' + desc, 15548997);
  document.getElementById('emModal').classList.remove('open');
  save();
  window.render();
};
window.clearCall = function(id) { state.calls = state.calls.filter(c => c.id !== id); save(); window.render(); };
window.addCitation = function() {
  const plate = document.getElementById('citPlate').value.trim().toUpperCase(), desc = document.getElementById('citDesc').value.trim(), fine = parseInt(document.getElementById('citFine').value) || 500;
  if (!plate || !desc) return;
  const id = Math.floor(3381 + Math.random() * 600);
  state.citations.unshift({ id, plate, desc, officer: state.user.username, fine });
  sendHook('📄 Citation #' + id, '**Plate:** ' + plate + '\n**Offense:** ' + desc + '\n**Fine:** $' + fine);
  document.getElementById('citModal').classList.remove('open');
  save();
  window.render();
};
window.deleteCitation = function(id) { if (isAdmin()) { state.citations = state.citations.filter(c => c.id !== id); save(); window.render(); } };
window.addLeave = function() { const r = document.getElementById('loaReason').value.trim(); if (r) { state.leaves.unshift({ user: state.user.username, dept: state.dept, reason: r, dates: document.getElementById('loaDates').value.trim() || '3 Days' }); save(); window.render(); } };
window.removeLeave = function(i) { if (isDeptLeader(state.dept)) { state.leaves.splice(i, 1); save(); window.render(); } };
window.grantAdmin = function() { const n = document.getElementById('admName').value.trim(), id = document.getElementById('admId').value.trim(); if (isAdmin() && n && id) { state.admins.push({ name: n, discordId: id }); save(); window.render(); } };
window.revokeAdmin = function(id) { if (isAdmin() && id !== OWNER_ID) { state.admins = state.admins.filter(a => a.discordId !== id); save(); window.render(); } };
window.addOfficer = function() {
  const name = document.getElementById('oName').value.trim(), discordId = document.getElementById('oId').value.trim();
  if (!isAdmin() || !name || !discordId) return;
  state.roster.push({ name, discordId, dept: document.getElementById('oDept').value, group: document.getElementById('oGroup').value, rank: document.getElementById('oRank').value.trim() || 'Officer', callsign: document.getElementById('oCall').value.trim().toUpperCase() || '1A-10', status: '10-7 Off-Duty', onDuty: false, shiftStart: null, pastSeconds: 0 });
  save();
  window.render();
};
window.removeOfficer = function(i) { if (isAdmin()) { state.roster.splice(i, 1); save(); window.render(); } };
window.saveWebhook = function() {
  if (!isAdmin()) return;
  const url = document.getElementById('cfgHook').value.trim();
  state.config.webhookUrl = url;
  save();
  alert(url ? 'Discord Webhook saved & synced!' : 'Webhook cleared!');
  window.render();
};
window.filterCodes = function() { const q = (document.getElementById('tcSearch')?.value || '').toLowerCase(); document.querySelectorAll('#tcBody tr').forEach(tr => tr.style.display = tr.innerText.toLowerCase().includes(q) ? '' : 'none'); };

window.render = function() {
  const root = document.getElementById('app');
  if (!root) return;

  if (!state.user) {
    root.innerHTML = `<div class="login-wrap"><div class="login-card"><div class="login-left"><div style="display:flex;align-items:center;gap:10px;width:100%;"><div class="brand-badge" style="overflow:hidden;padding:0;"><img src="assets/logo.png" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerText='JSFR'"></div><div><div style="font-weight:800;font-size:14px;">JSFR CAD</div><div style="font-size:11px;color:#71717a;">Southwest Florida RP</div></div></div><div><div class="crest" style="margin:0 auto;overflow:hidden;padding:0;"><img src="assets/logo.png" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerText='JSFR'"></div><div class="clock-big mono">${new Date().toTimeString().split(' ')[0]}</div></div><div style="font-size:11px;color:#71717a;">JoJo's Southwest Florida Roleplay</div></div><div class="login-right"><h2 style="margin:0 0 6px;">Sign in to continue</h2><p style="margin:0 0 22px;font-size:13px;color:#71717a;">Verify with Discord to sync your JSFR roles & MDT workspace.</p><button class="btn-discord" onclick="window.signIn()">Sign in with Discord</button><div class="step"><span class="step-num">1</span><span>Discord confirms your identity</span></div><div class="step"><span class="step-num">2</span><span>Auto-syncs your JSFR server roles</span></div><div class="step"><span class="step-num">3</span><span>Opens your assigned department</span></div></div></div></div>`;
    return;
  }

  const myProf = state.roster.find(r => String(r.discordId) === String(state.user.discordId));
  if (!myProf && !isAdmin()) {
    root.innerHTML = `<div class="login-wrap"><div class="login-card" style="grid-template-columns:1fr;max-width:500px;"><div class="login-right" style="padding:36px;">
      <span class="pill-code mono" style="margin-bottom:10px;">DISCORD CONNECTED • ${state.user.username}</span>
      <h2 style="margin:6px 0 8px;">Select Your JSFR Department</h2>
      <p style="margin:0 0 20px;font-size:13px;color:#a1a1aa;">Choose the exact department channel you are in on our Discord server to enter the CAD:</p>
      <div style="display:flex;flex-direction:column;gap:12px;">
        <select id="regDept">${Object.entries(DEPTS).map(([k, v]) => `<option value="${k}">${v.name} (${k})</option>`).join('')}</select>
        <input id="regCall" placeholder="Requested Callsign (e.g., 2B-14)">
        <button class="btn-discord" style="margin:4px 0 0;" onclick="window.registerOfficer()">Enter Department Terminal</button>
      </div>
    </div></div></div>`;
    return;
  }

  const activeUnits = state.roster.filter(u => u.onDuty);
  const myCallsign = myProf ? myProf.callsign : '101';
  const topCall = state.calls[0];
  const quickStatuses = ['10-8 In Service', '10-6 Busy', '10-11 Traffic Stop', '10-97 En Route', '10-23 On Scene', '10-7 Off-Duty'];

  let main = '';
  if (state.view === 'mdt') {
    const rtoList = state.rtoUsers || [];
    main = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;">
        <div>
          <h1 style="margin:0;font-size:22px;">Welcome back, ${state.user.username}</h1>
          <p style="margin:3px 0 0;font-size:12px;color:#71717a;">JoJo's Southwest Florida Roleplay • Emergency Services Portal</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-dark" onclick="window.toggleRTO(true)">${state.inRTO ? 'In #RTO (Connected)' : 'Join #RTO Voice'}</button>
          <button class="btn-dark" onclick="document.getElementById('emModal').classList.add('open')">New Emergency</button>
          <button class="btn-blue" onclick="document.getElementById('citModal').classList.add('open')">+ Issue Citation</button>
        </div>
      </div>

      <div class="stats-4">
        <div class="stat-box"><div class="stat-k">In RTO</div><div class="stat-v" style="color:${state.inRTO ? '#34d399' : '#f87171'};">${state.inRTO ? 'In #RTO' : 'Not in RTO'}</div><div style="font-size:11px;color:#71717a;">Required to start shift</div></div>
        <div class="stat-box"><div class="stat-k">Law Enforcement</div><div class="stat-v">4 Divisions</div><div style="font-size:11px;color:#71717a;">FHP • SCSO • SPD • SCFD</div></div>
        <div class="stat-box"><div class="stat-k">Your Shift</div><div class="stat-v" style="color:${myProf && myProf.onDuty ? '#34d399' : '#fff'};">${myProf && myProf.onDuty ? 'On Duty' : 'Off Duty'}</div><div style="font-size:11px;color:#71717a;">${myProf ? myProf.dept + ' • ' + myProf.callsign : 'Command'}</div></div>
        <div class="stat-box"><div class="stat-k">Active Units</div><div class="stat-v">${activeUnits.length}</div><div style="font-size:11px;color:#71717a;">On patrol right now</div></div>
      </div>

      <div class="panel">
        <div class="panel-top"><h3>Southwest Florida Roleplay Server — In #RTO Right Now</h3><button class="btn-dark" style="padding:5px 11px;font-size:11.5px;" onclick="window.toggleRTO(true)">${state.inRTO ? 'Leave #RTO' : 'Join #RTO'}</button></div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          ${rtoList.length ? rtoList.map(u => `<span class="rto-pill"><span class="rto-dot"></span>${u.name} <span style="color:#71717a;font-size:11px;">(${u.dept})</span></span>`).join('') : '<span style="font-size:12.5px;color:#71717a;">Nobody in #RTO right now — click <strong>Join #RTO</strong> to unlock shift clock-in.</span>'}
        </div>
      </div>

      <div class="panel">
        <div class="panel-top"><h3>Where You Serve — JSFR Departments</h3></div>
        <div class="grid-2">
          ${Object.entries(DEPTS).map(([code, d]) => {
            const m = state.roster.filter(r => r.dept === code);
            return `<div class="unit-tile" style="cursor:pointer;" onclick="window.clickDept('${code}')"><div><span class="pill-code mono">${code}</span><div style="font-weight:700;margin-top:6px;">${d.name}</div><div style="font-size:11.5px;color:#71717a;">${m.filter(x => x.onDuty).length} On Duty • ${m.length} Roster</div></div><span style="color:#71717a;font-size:18px;">›</span></div>`;
          }).join('')}
        </div>
      </div>

      <div class="grid-2">
        <div class="panel"><div class="panel-top"><h3>Plate & License Check (10-27 / 10-28)</h3></div><div style="display:flex;gap:8px;"><input id="ncicInput" placeholder="Plate (JSFR-901) or name..." style="flex:1;"><button class="btn-blue" onclick="window.lookupPlate()">Query</button></div><div id="ncicOut"><div style="padding:12px;color:#71717a;font-size:13px;">Ready for query.</div></div></div>
        <div class="panel"><div class="panel-top"><h3>Active Priority Calls (${state.calls.length})</h3><button class="btn-blue" onclick="document.getElementById('emModal').classList.add('open')">+ New Call</button></div>${state.calls.length ? state.calls.map(c => `<div class="unit-tile"><div><div style="font-weight:800;font-size:13px;color:#f87171;">#${c.id} • ${c.code}</div><div style="font-size:12.5px;">${c.loc}</div><div style="font-size:11.5px;color:#a1a1aa;">${c.desc}</div></div><button class="btn-dark" onclick="window.clearCall(${c.id})">Code 4</button></div>`).join('') : '<div style="color:#71717a;font-size:13px;padding:10px;">Code 4 — No active emergency calls.</div>'}</div>
      </div>

      <div class="grid-2">
        <div class="panel"><div class="panel-top"><h3>Live Unit Locations (10-20)</h3><button class="btn-blue" onclick="window.updateMyPostal()">Update My 10-20</button></div>${activeUnits.length ? activeUnits.map(u => `<div class="unit-tile"><div><span class="pill-code mono">${u.callsign}</span> <strong style="margin-left:6px;">${u.name}</strong><div style="font-size:11.5px;color:#a1a1aa;margin-top:3px;">${u.postal || 'Postal 101 • Patrol Sector 1'}</div></div><span class="live-badge"><span class="live-dot"></span>${u.dept}</span></div>`).join('') : '<div style="color:#71717a;font-size:13px;padding:10px;">No units clocked on duty yet.</div>'}</div>
        <div class="panel"><div class="panel-top"><h3>Active BOLOs & Warrants (10-30)</h3><button class="btn-blue" onclick="window.addBolo()">+ Post BOLO</button></div>${state.bolos.length ? state.bolos.map(b => `<div class="unit-tile"><div><div style="font-weight:800;font-size:13px;color:#fbbf24;">BOLO #${b.id} • ${b.subject}</div><div style="font-size:12px;color:#e4e4e7;margin-top:2px;">${b.reason}</div><div style="font-size:11px;color:#71717a;margin-top:2px;">Issued by ${b.by}</div></div><button class="btn-dark" onclick="window.clearBolo(${b.id})">10-15 Clear</button></div>`).join('') : '<div style="color:#71717a;font-size:13px;padding:10px;">No active BOLOs or warrants.</div>'}</div>
      </div>`;
  }

  if (state.view === 'dept') {
    const d = DEPTS[state.dept] || DEPTS.SCSO;
    const members = state.roster.filter(r => r.dept === state.dept);
    const onDutyCount = members.filter(m => m.onDuty).length;
    const deptLeaves = state.leaves.filter(l => l.dept === state.dept);
    const deptLogs = state.logs.filter(l => l.dept === state.dept);
    const canManageDept = isDeptLeader(state.dept);
    let sub = '';

    if (state.subTab === 'overview') {
      sub = `<div class="stats-4"><div class="stat-box"><div class="stat-k">Roster</div><div class="stat-v">${members.length}</div></div><div class="stat-box"><div class="stat-k">On Patrol (10-8)</div><div class="stat-v" style="color:#34d399;">${onDutyCount}</div></div><div class="stat-box"><div class="stat-k">Off-Duty (10-7)</div><div class="stat-v">${members.length - onDutyCount}</div></div><div class="stat-box"><div class="stat-k">On Leave</div><div class="stat-v">${deptLeaves.length}</div></div></div>
      <div class="grid-3">${['Command Staff','Supervisors','Patrol Officers'].map(grp => { const list = members.filter(m => m.group === grp); return `<div class="rank-col"><div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#a1a1aa;text-transform:uppercase;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid #1f1f26;"><span>${grp}</span><span>${list.filter(x => x.onDuty).length}/${list.length}</span></div>${list.length ? list.map(u => { const idx = state.roster.indexOf(u); return `<div class="unit-tile"><div><span class="pill-code mono">${u.callsign}</span><div style="font-weight:700;margin-top:4px;">${u.name}</div><div style="font-size:11.5px;color:#71717a;">${u.rank}</div></div><div class="slider ${u.onDuty ? 'on' : ''}" onclick="window.toggleSlider(${idx})"><div class="track"></div><span>${u.onDuty ? 'On Duty' : 'Off Duty'}</span></div></div>`; }).join('') : '<div style="color:#71717a;font-size:12px;text-align:center;padding:20px;">No personnel assigned</div>'}</div>`; }).join('')}</div>`;
    } else if (state.subTab === 'roster') {
      sub = `<div class="panel"><div class="panel-top"><h3>${d.name} Roster</h3></div><table><thead><tr><th>Callsign</th><th>Officer</th><th>Rank Group</th><th>Exact Rank</th><th>Toggle</th></tr></thead><tbody>${members.map(u => { const idx = state.roster.indexOf(u); return `<tr><td><span class="pill-code mono">${u.callsign}</span></td><td><strong>${u.name}</strong></td><td>${u.group}</td><td>${u.rank}</td><td><div class="slider ${u.onDuty ? 'on' : ''}" style="align-items:flex-start;" onclick="window.toggleSlider(${idx})"><div class="track"></div></div></td></tr>`; }).join('')}</tbody></table></div>`;
    } else if (state.subTab === 'shifts') {
      const myDeptIdx = myProf ? state.roster.indexOf(myProf) : -1;
      sub = `
        <div class="shift-hero">
          <div class="stat-k">RIGHT NOW • ${d.name.toUpperCase()}</div>
          <div style="font-size:20px;font-weight:800;margin:6px 0;">${onDutyCount ? onDutyCount + ' Officer' + (onDutyCount > 1 ? 's' : '') + ' On Duty' : 'Nobody from this department is clocked on'}</div>
          ${myDeptIdx !== -1 ? `
            <div style="margin:10px auto 14px;font-size:28px;font-weight:800;color:${myProf.onDuty ? '#34d399' : '#71717a'};" class="shift-timer" data-shift-idx="${myDeptIdx}">${myProf.onDuty ? formatDuration(getLiveShiftSec(myProf)) : '00:00:00'}</div>
            ${!state.inRTO && !myProf.onDuty
              ? `<button class="btn-dark" style="padding:9px 20px;border-color:#f59e0b;color:#fbbf24;" onclick="window.toggleRTO(true)">Join #RTO First to Start Shift</button>`
              : `<button class="${myProf.onDuty ? 'btn-danger' : 'btn-blue'}" style="padding:9px 20px;" onclick="window.toggleSlider(${myDeptIdx})">${myProf.onDuty ? 'End Shift (10-42)' : 'Start Shift (10-41)'}</button>`
            }
          ` : `<div style="font-size:12px;color:#71717a;margin-top:8px;">Join #RTO first to clock officers onto patrol.</div>`}
        </div>
        <div class="panel">
          <div class="panel-top"><h3>Shift Activity & Duty Log</h3><span class="live-badge"><span class="live-dot"></span>LIVE SHIFT CLOCK</span></div>
          <table><thead><tr><th>Callsign</th><th>Officer</th><th>Rank</th><th>Status</th><th>Active Shift</th><th>Total Time</th><th>Toggle</th></tr></thead><tbody>
            ${members.map(u => { const idx = state.roster.indexOf(u); return `<tr><td><span class="pill-code mono">${u.callsign}</span></td><td><strong>${u.name}</strong></td><td>${u.rank}</td><td>${u.onDuty ? '<span class="live-badge"><span class="live-dot"></span>On Duty</span>' : '<span style="color:#71717a;">Off-Duty</span>'}</td><td class="shift-timer" data-shift-idx="${idx}" style="font-weight:800;color:${u.onDuty ? '#34d399' : '#71717a'};">${u.onDuty ? formatDuration(getLiveShiftSec(u)) : '00:00:00'}</td><td class="shift-timer" data-total-idx="${idx}">${formatDuration((u.pastSeconds || 0) + getLiveShiftSec(u))}</td><td><div class="slider ${u.onDuty ? 'on' : ''}" style="align-items:flex-start;" onclick="window.toggleSlider(${idx})"><div class="track"></div></div></td></tr>`; }).join('')}
          </tbody></table>
        </div>`;
    } else if (state.subTab === 'leave') {
      sub = `<div class="panel"><div class="panel-top"><h3>Leave (LOA)</h3></div><div style="display:flex;gap:10px;margin-bottom:16px;"><input id="loaReason" placeholder="Reason..." style="flex:2;"><input id="loaDates" placeholder="Duration" style="flex:1;"><button class="btn-blue" onclick="window.addLeave()">Submit</button></div>${deptLeaves.length ? deptLeaves.map((l, i) => `<div class="unit-tile"><div><strong>${l.user}</strong> — ${l.reason}</div><div style="display:flex;gap:8px;"><span class="pill-code">${l.dates}</span>${canManageDept ? `<button class="btn-danger" onclick="window.removeLeave(${i})">Remove</button>` : ''}</div></div>`).join('') : '<div style="color:#71717a;text-align:center;padding:20px;">No active leave requests.</div>'}</div>`;
    } else if (state.subTab === 'docs') {
      const deptDocs = state.docs.filter(doc => doc.dept === state.dept || doc.dept === 'ALL');
      sub = `${canManageDept ? `<div class="panel"><div class="panel-top"><h3>Publish Department Rules / SOP Document</h3></div><div style="display:flex;flex-direction:column;gap:10px;"><div style="display:flex;gap:10px;"><input id="docTitle" placeholder="Document Title (e.g., Pursuit Policy)" style="flex:2;"><input id="docCat" placeholder="Category (e.g., Rules / SOP)" style="flex:1;"></div><textarea id="docBody" rows="3" placeholder="Write rules, uniform guidelines, or patrol procedures here..."></textarea><button class="btn-blue" style="align-self:flex-start;" onclick="window.addDoc()">+ Publish to ${state.dept} Documents</button></div></div>` : ''}
      <div class="panel"><div class="panel-top"><h3>${d.name} — Rules & SOP Documents (${deptDocs.length})</h3></div>${deptDocs.map(doc => `<div class="unit-tile" style="flex-direction:column;align-items:stretch;"><div style="display:flex;justify-content:space-between;align-items:center;"><div><span class="pill-code">${doc.category}</span> <strong style="margin-left:8px;font-size:14px;">${doc.title}</strong></div><div style="display:flex;align-items:center;gap:8px;"><span style="font-size:11px;color:#71717a;">By ${doc.author}</span>${canManageDept && doc.dept !== 'ALL' ? `<button class="btn-danger" onclick="window.deleteDoc(${doc.id})">Delete</button>` : ''}</div></div><div style="margin-top:10px;padding-top:10px;border-top:1px solid #1f1f26;font-size:13px;color:#e4e4e7;white-space:pre-line;">${doc.body}</div></div>`).join('')}</div>`;
    } else if (state.subTab === 'logs') {
      sub = `<div class="panel"><div class="panel-top"><h3>Activity Log</h3></div><table><thead><tr><th>Member</th><th>Action</th><th>Details</th><th>Time</th></tr></thead><tbody>${deptLogs.map(l => `<tr><td><strong>${l.user}</strong></td><td><span class="pill-code mono">${l.action}</span></td><td>${l.detail}</td><td style="color:#71717a;">${l.time}</td></tr>`).join('')}</tbody></table></div>`;
    }

    main = `<div class="dept-banner"><img src="assets/banner-${state.dept.toLowerCase()}.jpg" onerror="this.style.display='none'"><div class="dept-banner-content"><span class="pill-code mono">${state.dept} DIVISION</span><h1 style="margin:6px 0 3px;font-size:24px;">${d.name}</h1><p style="margin:0;font-size:12.5px;color:#a1a1aa;">${d.sub}</p></div></div>
    <div style="display:flex;gap:8px;border-bottom:1px solid #1f1f26;padding-bottom:12px;margin-bottom:20px;flex-wrap:wrap;">${DEPT_TABS.map(([id, lbl]) => `<button class="st-btn ${state.subTab === id ? 'active' : ''}" onclick="window.goDeptTab('${state.dept}','${id}')">${lbl}</button>`).join('')}</div>${sub}`;
  } else if (state.view === 'codes') {
    main = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;"><h1 style="margin:0;font-size:22px;">10-Codes, Alphabet & Response</h1><input id="tcSearch" onkeyup="window.filterCodes()" placeholder="Search 10-code..." style="width:240px;"></div>
    <div class="grid-2"><div class="panel"><div class="panel-top"><h3>10-Codes (10-0 to 10-99)</h3></div><table><tbody id="tcBody">${TEN_CODES.map(([c, m]) => `<tr><td style="width:95px;"><span class="pill-code mono">${c}</span></td><td>${m}</td></tr>`).join('')}</tbody></table></div>
    <div><div class="panel"><div class="panel-top"><h3>Code Response</h3></div><table><tbody>${CODE_RESPONSES.map(([c, m]) => `<tr><td style="width:110px;"><span class="pill-code mono">${c}</span></td><td>${m}</td></tr>`).join('')}</tbody></table></div>
    <div class="panel"><div class="panel-top"><h3>Signals</h3></div><table><tbody>${SIGNALS.map(([c, m]) => `<tr><td style="width:110px;"><span class="pill-code mono">${c}</span></td><td>${m}</td></tr>`).join('')}</tbody></table></div>
    <div class="panel"><div class="panel-top"><h3>Phonetic Alphabet</h3></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">${PHONETIC.map(([l, w]) => `<div style="display:flex;justify-content:space-between;padding:7px 10px;background:#16161b;border-radius:6px;font-size:12px;"><strong class="mono">${l}</strong><span>${w}</span></div>`).join('')}</div></div></div></div>`;
  } else if (state.view === 'db') {
    main = `<div class="panel"><div class="panel-top"><h3>Police Database — Citations</h3><button class="btn-blue" onclick="document.getElementById('citModal').classList.add('open')">+ New Citation</button></div><table><thead><tr><th>ID</th><th>Plate</th><th>Violation</th><th>Officer</th><th>Fine</th>${isAdmin() ? '<th>Admin</th>' : ''}</tr></thead><tbody>${state.citations.map(c => `<tr><td><span class="pill-code mono">#${c.id}</span></td><td class="mono"><strong>${c.plate}</strong></td><td>${c.desc}</td><td>${c.officer}</td><td><strong>$${c.fine}</strong></td>${isAdmin() ? `<td><button class="btn-danger" onclick="window.deleteCitation(${c.id})">Delete</button></td>` : ''}</tr>`).join('')}</tbody></table></div>`;
  } else if (state.view === 'admin' && isAdmin()) {
    main = `<div style="margin-bottom:20px;"><span class="admin-badge">PRIVATE OWNER & STAFF COMMAND</span><h1 style="margin:8px 0 4px;font-size:22px;">Owner Control & Permissions Center</h1></div>
    <div class="grid-2"><div class="panel"><div class="panel-top"><h3>1. Grant / Revoke Website Admin Powers</h3></div><div style="display:flex;gap:8px;margin-bottom:14px;"><input id="admName" placeholder="Username" style="flex:1;"><input id="admId" placeholder="Discord ID" style="flex:1;"><button class="btn-blue" onclick="window.grantAdmin()">Grant</button></div>${state.admins.map(a => `<div class="unit-tile"><div><strong>${a.name}</strong> <span class="mono" style="font-size:11px;color:#71717a;">(${a.discordId})</span></div>${a.discordId === OWNER_ID ? '<span class="admin-badge">OWNER</span>' : `<button class="btn-danger" onclick="window.revokeAdmin('${a.discordId}')">Revoke</button>`}</div>`).join('')}</div>
    <div class="panel"><div class="panel-top"><h3>2. Main Discord Server & Webhook Sync</h3></div><div style="font-size:12px;color:#a1a1aa;margin-bottom:10px;">Connected to Server ID <strong class="mono">${DEFAULT_CONFIG.guildId}</strong> with all 12 SCSO, SPD, SCFD & FHP rank roles active.</div><div style="display:flex;flex-direction:column;gap:10px;"><input id="cfgHook" placeholder="Discord Webhook URL (Logs & Alerts)" value="${state.config.webhookUrl || ''}"><button class="btn-blue" onclick="window.saveWebhook()">Save Webhook URL</button></div></div></div>
    <div class="panel"><div class="panel-top"><h3>3. Manage Department Personnel & Ranks</h3></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:16px;"><input id="oName" placeholder="Username"><input id="oId" placeholder="Discord ID"><select id="oDept">${Object.keys(DEPTS).map(k => `<option value="${k}">${k}</option>`).join('')}</select><select id="oGroup"><option>Command Staff</option><option>Supervisors</option><option selected>Patrol Officers</option></select><input id="oRank" placeholder="Rank"><input id="oCall" placeholder="Callsign"><button class="btn-blue" onclick="window.addOfficer()">+ Add</button></div><table><thead><tr><th>Dept</th><th>Callsign</th><th>Officer</th><th>Group</th><th>Rank</th><th>Action</th></tr></thead><tbody>${state.roster.map((u, i) => `<tr><td><span class="pill-code mono">${u.dept}</span></td><td class="mono">${u.callsign}</td><td><strong>${u.name}</strong></td><td>${u.group}</td><td>${u.rank}</td><td><button class="btn-danger" onclick="window.removeOfficer(${i})">Remove</button></td></tr>`).join('')}</tbody></table></div>`;
  }

  root.innerHTML = `<div class="shell"><aside class="sidebar"><div><div class="brand"><div class="brand-badge" style="overflow:hidden;padding:0;"><img src="assets/logo.png" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerText='JSFR'"></div><div><div style="font-weight:800;font-size:14px;">JSFR MDT</div><div style="font-size:11px;color:#71717a;">Southwest Florida RP</div></div></div><div class="sec-lbl">Terminal</div>
  <button class="nav-btn ${state.view === 'mdt' ? 'active' : ''}" onclick="window.goNav('mdt')">Active Dispatch MDT</button>
  <button class="nav-btn ${state.view === 'db' ? 'active' : ''}" onclick="window.goNav('db')">Police Database</button>
  <button class="nav-btn ${state.view === 'codes' ? 'active' : ''}" onclick="window.goNav('codes')"><span>10-Codes & Signals</span><span class="pill-code">10-99</span></button>
  ${isAdmin() ? `<button class="nav-btn ${state.view === 'admin' ? 'active' : ''}" onclick="window.goNav('admin')"><span>Owner Panel</span><span class="admin-badge">STAFF</span></button>` : ''}
  <div class="sec-lbl">Departments</div>${Object.keys(DEPTS).map(k => `<div class="dept-wrap ${state.openDept === k ? 'open' : ''}"><button class="nav-btn ${state.view === 'dept' && state.dept === k ? 'active' : ''}" onclick="window.clickDept('${k}')"><span>${DEPTS[k].short}</span><span style="display:flex;align-items:center;gap:6px;"><span class="pill-code">${k}</span><span class="chevron">›</span></span></button><div class="sub-list"><div class="sub-inner">${DEPT_TABS.map(([id, lbl]) => `<button class="sub-item ${state.view === 'dept' && state.dept === k && state.subTab === id ? 'active' : ''}" onclick="event.stopPropagation();window.goDeptTab('${k}','${id}')">${lbl}</button>`).join('')}</div></div></div>`).join('')}</div>
  <div style="border-top:1px solid #1e1e24;padding-top:12px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:700;font-size:12.5px;">${state.user.username}</div><div style="font-size:10.5px;color:#71717a;">${state.myStatus}</div></div><button class="btn-dark" style="padding:5px 9px;font-size:11px;" onclick="window.signOut()">Exit</button></div></aside>
  <main class="main">${(state.signal100 || topCall) ? `<div class="alert-strip"><div><div style="font-size:10px;font-weight:800;color:#fca5a5;">${state.signal100 ? 'SIGNAL 100 ACTIVE' : 'PRIORITY CALL #' + topCall.id}</div><div style="font-size:14px;font-weight:800;">${topCall ? topCall.code + ' — ' + topCall.loc : 'Emergency Traffic Only'}</div></div><div style="display:flex;gap:8px;"><button class="btn-dark" onclick="state.signal100=!state.signal100;save();window.render()">${state.signal100 ? 'Lift Signal 100' : 'Signal 100'}</button>${topCall ? `<button class="btn-dark" onclick="window.clearCall(${topCall.id})">Code 4</button>` : ''}</div></div>` : ''}
  <div class="mdt-header"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><button onclick="window.editCallsign()" class="pill-code mono" style="font-size:12px;padding:5px 10px;cursor:pointer;">${state.dept} • ${myCallsign} ✎</button><span class="mono" style="font-size:11.5px;color:#e4e4e7;background:#16161b;padding:5px 9px;border-radius:6px;border:1px solid #27272f;" id="mdtLiveClock">${new Date().toTimeString().split(' ')[0]}</span><button class="btn-dark" style="padding:5px 10px;font-size:11.5px;${state.inRTO ? 'border-color:#10b981;color:#34d399;' : ''}" onclick="window.toggleRTO(true)">${state.inRTO ? 'In #RTO' : 'Join #RTO'}</button><button class="btn-blue" style="padding:5px 10px;font-size:11.5px;" onclick="window.toggleMyShift()">${myProf && myProf.onDuty ? 'End Shift (10-42)' : 'Start Shift (10-41)'}</button></div><div class="status-bar">${quickStatuses.map(s => `<button class="st-btn ${state.myStatus === s ? 'active' : ''}" onclick="window.setStatus('${s}')">${s}</button>`).join('')}<button class="st-btn panic ${state.myStatus.includes('10-99') ? 'active' : ''}" onclick="window.setStatus('10-99 Officer in Distress/Down')">10-99 PANIC</button></div></div>${main}</main></div>
  <div class="modal" id="emModal"><div class="modal-box"><h3 style="margin:0;">Dispatch Priority Call</h3><input id="cCode" placeholder="10-Code & Call Type"><input id="cLoc" placeholder="Location / Postal"><input id="cDesc" placeholder="Details..."><div style="display:flex;gap:8px;"><button class="btn-blue" style="flex:1;" onclick="window.addCall()">Broadcast</button><button class="btn-dark" onclick="document.getElementById('emModal').classList.remove('open')">Cancel</button></div></div></div>
  <div class="modal" id="citModal"><div class="modal-box"><h3 style="margin:0;">Issue Citation</h3><input id="citPlate" placeholder="License Plate"><input id="citDesc" placeholder="Violation"><input id="citFine" type="number" value="500"><div style="display:flex;gap:8px;"><button class="btn-blue" style="flex:1;" onclick="window.addCitation()">Submit</button><button class="btn-dark" onclick="document.getElementById('citModal').classList.remove('open')">Cancel</button></div></div></div>`;
};

document.addEventListener('DOMContentLoaded', async () => {
  await pullCloudState(true);
  const savedSess = sessionStorage.getItem('jsfr_session');
  if (savedSess && !window.location.hash.includes('access_token=')) {
    try { state.user = JSON.parse(savedSess); } catch (e) { state.user = null; }
  }
  await handleOAuth();
  window.render();
});
