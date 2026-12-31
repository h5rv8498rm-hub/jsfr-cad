
function activateOfficerSession(userObj) {
  state.user = userObj;
  sessionStorage.setItem('jsfr_active_user', JSON.stringify(userObj));
  const prof = state.roster.find(r => r.discordId === userObj.discordId);
  if (prof) {
    prof.name = userObj.username;
    state.dept = prof.dept;
    state.openDept = prof.dept;
    state.view = 'dept';
    state.subTab = 'overview';
  } else if (!isAdmin()) {
    state.view = 'mdt';
  }
  save();
}
const OWNER_ID = '1154719450755498006';

const DEPTS = {
  FMPD: { short: 'Fort Myers PD', name: 'Fort Myers Police Department', sub: 'Municipal Law Enforcement • City of Fort Myers' },
  LCSO: { short: 'Lee County Sheriff', name: "Lee County Sheriff's Office", sub: 'Countywide Patrol & Tactical Operations • Lee County' },
  FHP:  { short: 'FL Highway Patrol', name: 'Florida Highway Patrol', sub: 'Statewide Highway & Interstate Enforcement • Troop F' },
  SCSO: { short: 'Sarasota Sheriff', name: "Sarasota County Sheriff's Office", sub: 'County Law Enforcement • Sarasota County' },
  SPD:  { short: 'Sarasota PD', name: 'Sarasota Police Department', sub: 'City Patrol & Traffic Enforcement • Sarasota' },
  SCFD: { short: 'Sarasota Fire/EMS', name: 'Sarasota County Fire Department', sub: 'Fire Suppression, Rescue & ALS Medical Services' }
};

const DEPT_TABS = [['overview','Overview'],['roster','Roster'],['shifts','Shifts'],['leave','Leave'],['docs','Documents'],['logs','Logging']];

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

let state = JSON.parse(localStorage.getItem('jsfr_v11')) || {
  user: null, view: 'mdt', dept: 'SCSO', subTab: 'overview', openDept: 'SCSO',
  myStatus: '10-8 In Service', inRTO: false, signal100: false,
  config: { clientId: '1588259801350012930', guildId: '', webhookUrl: '' },
  admins: [{ name: 'JoJo (Website Owner)', discordId: OWNER_ID }],
  roster: [
    { name: 'JoJo', discordId: OWNER_ID, dept: 'SCSO', group: 'Command Staff', rank: 'Sheriff / ESS Overseer', callsign: '101', status: '10-8 In Service', onDuty: true, shiftStart: Date.now() - 845000, pastSeconds: 51600 },
    { name: 'idzahm', discordId: OWNER_ID, dept: 'SCSO', group: 'Patrol Officers', rank: 'Deputy Sheriff', callsign: '2B-14', status: '10-7 Off-Duty', onDuty: false, shiftStart: null, pastSeconds: 24300 },
    { name: 'Officer_Vance', discordId: '882910449201928311', dept: 'FMPD', group: 'Command Staff', rank: 'Chief of Police', callsign: '100', status: '10-8 In Service', onDuty: true, shiftStart: Date.now() - 1920000, pastSeconds: 69000 },
    { name: 'Trooper_Miller', discordId: '774102938475610293', dept: 'FHP', group: 'Supervisors', rank: 'FHP Supervisor', callsign: '3S-04', status: 'Signal 11 Radar', onDuty: true, shiftStart: Date.now() - 620000, pastSeconds: 41400 },
    { name: 'Deputy_Brooks', discordId: '665201928374651029', dept: 'LCSO', group: 'Patrol Officers', rank: 'LCSO Deputy', callsign: '4L-11', status: '10-7 Off-Duty', onDuty: false, shiftStart: null, pastSeconds: 15300 },
    { name: 'Chief_Dawson', discordId: '554301928374651920', dept: 'SPD', group: 'Command Staff', rank: 'SPD Chief', callsign: '5P-01', status: '10-8 In Service', onDuty: true, shiftStart: Date.now() - 410000, pastSeconds: 57600 },
    { name: 'Capt_Hayes', discordId: '443201928374651839', dept: 'SCFD', group: 'Command Staff', rank: 'SCFD Chief', callsign: 'E-1', status: '10-8 In Service', onDuty: true, shiftStart: Date.now() - 1100000, pastSeconds: 46200 }
  ],
  vehicles: [
    { plate: 'JSFR-901', owner: 'Marcus Vance', model: 'Black Dodge Charger', flag: '10-30 WANTED • 10-66 RECKLESS' },
    { plate: 'SWFL-204', owner: 'Elena Brooks', model: 'White Ford Explorer', flag: '10-31 VALID / CLEAN' }
  ],
  calls: [],
  citations: [{ id: 3380, plate: 'JSFR-901', desc: '10-66 Reckless Driving & Excessive Speeding', officer: 'JoJo (101)', fine: 800 }],
  leaves: [],
  logs: [{ user: 'JoJo', dept: 'SCSO', action: '10-41 SHIFT_STARTED', detail: 'Beginning Tour of Duty (Callsign 101)', time: '14m ago' }]
};

function save() { localStorage.setItem('jsfr_v11', JSON.stringify(state)); }
function isAdmin() { return state.user && (state.user.discordId === OWNER_ID || state.admins.some(a => a.discordId === state.user.discordId)); }

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = String(Math.floor(s / 3600)).padStart(2, '0');
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${h}:${m}:${r}`;
}

function getLiveShiftSec(u) {
  return u.onDuty && u.shiftStart ? Math.floor((Date.now() - u.shiftStart) / 1000) : 0;
}

/* Update live ticking shift clocks every second without re-rendering inputs */
setInterval(() => {
  const topClock = document.getElementById('mdtLiveClock');
  if (topClock) topClock.innerText = new Date().toTimeString().split(' ')[0];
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

async function handleOAuth() {
  if (!window.location.hash.includes("access_token=")) return;
  const tok = new URLSearchParams(window.location.hash.substring(1)).get("access_token");
  const res = await fetch("https://discord.com/oauth2/authorize?client_id=" + "/api/users/@me", { headers: { Authorization: "Bearer " + tok } });
  const u = await res.json();
  if (u && u.id) {
    activateOfficerSession({ username: u.global_name || u.username, discordId: u.id, email: u.email || '' });
    history.replaceState(null, null, window.location.pathname);
    save(); render();
  }
}

async function handleOAuth() {
  if (!window.location.hash.includes("access_token=")) return;
  const tok = new URLSearchParams(window.location.hash.substring(1)).get("access_token");
  try {
    const u = await (await fetch("https://discord.com" + "/api/users/@me", { headers: { Authorization: "Bearer " + tok } })).json();
    if (u && u.id) {
      activateOfficerSession({ username: u.global_name || u.username, discordId: u.id, email: u.email || "" });
      history.replaceState(null, null, window.location.pathname);
      render();
    }
  } catch (e) { console.error(e); }
}

function signIn() {
  const cid = state.config.clientId || "1588259801350012930";
  const redir = encodeURIComponent(window.location.origin + window.location.pathname);
  const path = "/" + "oauth2/authorize?client_id=" + cid + "&redirect_uri=" + redir + "&response_type=token&scope=identify%20email%20guilds";
  window.location.href = "https://discord.com" + path;
}

function signOut() { sessionStorage.removeItem('jsfr_active_user'); state.user = null; save(); render(); }
function clickDept(code) { state.openDept = (state.openDept === code && state.view === 'dept') ? null : code; state.view = 'dept'; state.dept = code; state.subTab = 'overview'; save(); render(); }
function openDeptSub(code, tab) { state.view = 'dept'; state.dept = code; state.openDept = code; state.subTab = tab; save(); render(); }

function editCallsign() {
  const me = state.roster.find(r => r.discordId === state.user.discordId);
  const next = prompt('Enter your Callsign (e.g., 101 or 2B-14):', me ? me.callsign : '101');
  if (next && next.trim() && me) { me.callsign = next.trim().toUpperCase(); save(); render(); }
}

function setStatus(st) {
  state.myStatus = st;
  const me = state.roster.find(r => r.discordId === state.user.discordId);
  if (me) {
    const goingOff = st.includes('10-7');
    if (!goingOff && !me.onDuty) { me.onDuty = true; me.shiftStart = Date.now(); }
    if (goingOff && me.onDuty) { me.pastSeconds = (me.pastSeconds || 0) + getLiveShiftSec(me); me.shiftStart = null; me.onDuty = false; }
    me.status = st;
  }
  state.logs.unshift({ user: state.user.username, dept: state.dept, action: 'STATUS_UPDATE', detail: 'Updated status to ' + st, time: 'Just now' });
  if (st.includes('10-99')) {
    state.signal100 = true;
    state.calls.unshift({ id: Math.floor(500 + Math.random() * 400), code: '10-99 OFFICER IN DISTRESS • ' + state.user.username, loc: 'SIGNAL 100 ACTIVE • ALL UNITS CODE 3', desc: 'Panic beacon triggered.' });
    sendHook('🚨 10-99 OFFICER IN DISTRESS/DOWN', '**' + state.user.username + '** triggered panic alert!', 15548997);
  } else { sendHook('📻 Status Update', '**' + state.user.username + '** is now **' + st + '**'); }
  save(); render();
}

function toggleSlider(idx) {
  const u = state.roster[idx];
  if (!u.onDuty) {
    u.onDuty = true;
    u.shiftStart = Date.now();
    u.status = '10-41 / 10-8 In Service';
  } else {
    u.pastSeconds = (u.pastSeconds || 0) + getLiveShiftSec(u);
    u.shiftStart = null;
    u.onDuty = false;
    u.status = '10-42 / 10-7 Off-Duty';
  }
  state.logs.unshift({ user: u.name, dept: u.dept, action: u.onDuty ? '10-41 CLOCK_IN' : '10-42 CLOCK_OUT', detail: u.callsign + ' • ' + u.status, time: 'Just now' });
  sendHook(u.onDuty ? '🟢 10-41 Tour Started — [' + u.dept + '] ' + u.callsign : '🔴 10-42 Tour Ended — [' + u.dept + '] ' + u.callsign, '**' + u.name + '** (' + u.rank + ') is now **' + u.status + '**', u.onDuty ? 1096065 : 15548997);
  save(); render();
}

function lookupPlate() {
  const q = document.getElementById('ncicInput').value.trim().toUpperCase();
  const f = state.vehicles.find(v => v.plate.includes(q) || v.owner.toUpperCase().includes(q));
  document.getElementById('ncicOut').innerHTML = f
    ? '<div style="padding:12px;background:#111827;border:1px solid #2563eb;border-radius:8px;margin-top:10px;"><strong>' + f.plate + '</strong> — ' + f.model + '<br><span style="font-size:12px;color:#94a3b8;">Owner: ' + f.owner + '</span> • <span class="pill-code">' + f.flag + '</span></div>'
    : '<div style="padding:12px;color:#94a3b8;font-size:13px;">No 10-28 / 10-27 record found for "' + q + '".</div>';
}

function addCall() {
  const code = document.getElementById('cCode').value.trim().toUpperCase();
  const loc = document.getElementById('cLoc').value.trim();
  const desc = document.getElementById('cDesc').value.trim();
  if (!code || !loc) return;
  const id = Math.floor(100 + Math.random() * 899);
  state.calls.unshift({ id, code, loc, desc });
  sendHook('🚨 NEW CALL #' + id + ' — ' + code, '**Location:** ' + loc + '\n**Details:** ' + desc, 15548997);
  document.getElementById('emModal').classList.remove('open');
  save(); render();
}
function clearCall(id) { state.calls = state.calls.filter(c => c.id !== id); save(); render(); }

function addCitation() {
  const plate = document.getElementById('citPlate').value.trim().toUpperCase();
  const desc = document.getElementById('citDesc').value.trim();
  const fine = parseInt(document.getElementById('citFine').value) || 500;
  if (!plate || !desc) return;
  const id = Math.floor(3381 + Math.random() * 600);
  state.citations.unshift({ id, plate, desc, officer: state.user.username, fine });
  sendHook('📄 Citation #' + id, '**Plate:** ' + plate + '\n**Offense:** ' + desc + '\n**Fine:** $' + fine);
  document.getElementById('citModal').classList.remove('open');
  save(); render();
}
function deleteCitation(id) { if (isAdmin()) { state.citations = state.citations.filter(c => c.id !== id); save(); render(); } }
function addLeave() { const r = document.getElementById('loaReason').value.trim(); if (r) { state.leaves.unshift({ user: state.user.username, dept: state.dept, reason: r, dates: document.getElementById('loaDates').value.trim() || '3 Days' }); save(); render(); } }
function removeLeave(i) { if (isAdmin()) { state.leaves.splice(i, 1); save(); render(); } }
function grantAdmin() { const n = document.getElementById('admName').value.trim(), id = document.getElementById('admId').value.trim(); if (isAdmin() && n && id) { state.admins.push({ name: n, discordId: id }); save(); render(); } }
function revokeAdmin(id) { if (isAdmin() && id !== OWNER_ID) { state.admins = state.admins.filter(a => a.discordId !== id); save(); render(); } }
function addOfficer() {
  const name = document.getElementById('oName').value.trim(), discordId = document.getElementById('oId').value.trim();
  if (!isAdmin() || !name || !discordId) return;
  state.roster.push({ name, discordId, dept: document.getElementById('oDept').value, group: document.getElementById('oGroup').value, rank: document.getElementById('oRank').value.trim() || 'Officer', callsign: document.getElementById('oCall').value.trim().toUpperCase() || '1A-10', status: '10-7 Off-Duty', onDuty: false, shiftStart: null, pastSeconds: 0 });
  save(); render();
}
function removeOfficer(i) { if (isAdmin()) { state.roster.splice(i, 1); save(); render(); } }
function saveCfg() { if (isAdmin()) { state.config = { clientId: document.getElementById('cfgClient').value.trim(), guildId: document.getElementById('cfgGuild').value.trim(), webhookUrl: document.getElementById('cfgHook').value.trim() }; save(); alert('Discord settings saved!'); } }
function filterCodes() { const q = (document.getElementById('tcSearch')?.value || '').toLowerCase(); document.querySelectorAll('#tcBody tr').forEach(tr => tr.style.display = tr.innerText.toLowerCase().includes(q) ? '' : 'none'); }

function render() {
  const root = document.getElementById('app');
  if (!state.user) {
    root.innerHTML = `<div class="login-wrap"><div class="login-card"><div class="login-left"><div style="display:flex;align-items:center;gap:10px;width:100%;"><div class="brand-badge">JSFR</div><div><div style="font-weight:800;font-size:14px;">JSFR CAD</div><div style="font-size:11px;color:#64748b;">Southwest Florida RP</div></div></div><div><div class="crest" style="margin:0 auto;">JSFR</div><div class="clock-big mono">${new Date().toTimeString().split(' ')[0]}</div></div><div style="font-size:11px;color:#475569;">JoJo's Southwest Florida Roleplay</div></div><div class="login-right"><h2 style="margin:0 0 6px;">Sign in to continue</h2><p style="margin:0 0 20px;font-size:13px;color:#64748b;">Verify with Discord to enter your MDT.</p><button class="btn-discord" onclick="signIn()">Sign in with Discord</button></div></div></div>`;
    return;
  }

  const activeUnits = state.roster.filter(u => u.onDuty);
  const me = state.roster.find(r => r.discordId === state.user.discordId);
  const myIdx = me ? state.roster.indexOf(me) : 0;
  const myCallsign = me ? me.callsign : '101';
  const topCall = state.calls[0];
  const quickStatuses = ['10-8 In Service', '10-6 Busy', '10-11 Traffic Stop', '10-97 En Route', '10-23 On Scene', '10-7 Off-Duty'];

  let main = '';
  if (state.view === 'mdt') {
    main = `
      <div class="stats-4">
        <div class="stat-box"><div class="stat-k">On Patrol (10-8)</div><div class="stat-v" style="color:#34d399;">${activeUnits.length} Units</div></div>
        <div class="stat-box"><div class="stat-k">Active Calls</div><div class="stat-v">${state.calls.length} Calls</div></div>
        <div class="stat-box"><div class="stat-k">Your Current Shift</div><div class="stat-v mono" data-shift-idx="${myIdx}">${me && me.onDuty ? formatDuration(getLiveShiftSec(me)) : '00:00:00'}</div></div>
        <div class="stat-box"><div class="stat-k">Channel Status</div><div class="stat-v" style="color:${state.signal100 ? '#f87171' : '#34d399'};">${state.signal100 ? 'SIGNAL 100' : 'NORMAL'}</div></div>
      </div>
      <div class="panel"><div class="panel-top"><h3>JSFR Departments — Quick Overview</h3></div><div class="grid-3">${Object.entries(DEPTS).map(([code, d]) => { const m = state.roster.filter(r => r.dept === code); return `<div class="unit-tile" style="cursor:pointer;" onclick="openDeptSub('${code}','overview')"><div><span class="pill-code mono">${code}</span><div style="font-weight:700;margin-top:5px;">${d.name}</div><div style="font-size:11.5px;color:#64748b;">${m.filter(x => x.onDuty).length} On Duty • ${m.length} Roster</div></div><span style="color:#64748b;font-size:18px;">›</span></div>`; }).join('')}</div></div>
      <div class="grid-2">
        <div class="panel"><div class="panel-top"><h3>NCIC Plate & License Check (10-27 / 10-28)</h3></div><div style="display:flex;gap:8px;"><input id="ncicInput" placeholder="Plate (JSFR-901) or name..." style="flex:1;"><button class="btn-blue" onclick="lookupPlate()">Query</button></div><div id="ncicOut"><div style="padding:12px;color:#64748b;font-size:13px;">Ready for query.</div></div></div>
        <div class="panel"><div class="panel-top"><h3>Active Priority Calls (${state.calls.length})</h3><button class="btn-blue" onclick="document.getElementById('emModal').classList.add('open')">+ New Call</button></div>${state.calls.length ? state.calls.map(c => `<div class="unit-tile"><div><div style="font-weight:800;font-size:13px;color:#f87171;">#${c.id} • ${c.code}</div><div style="font-size:12.5px;">${c.loc}</div><div style="font-size:11.5px;color:#94a3b8;">${c.desc}</div></div><button class="btn-dark" onclick="clearCall(${c.id})">Code 4</button></div>`).join('') : '<div style="color:#64748b;font-size:13px;padding:10px;">Code 4 — No active emergency calls.</div>'}</div>
      </div>`;
  } else if (state.view === 'dept') {
    const d = DEPTS[state.dept], members = state.roster.filter(r => r.dept === state.dept), onDutyCount = members.filter(m => m.onDuty).length, deptLeaves = state.leaves.filter(l => l.dept === state.dept), deptLogs = state.logs.filter(l => l.dept === state.dept);
    let sub = '';
    if (state.subTab === 'overview') {
      sub = `<div class="stats-4"><div class="stat-box"><div class="stat-k">Roster</div><div class="stat-v">${members.length}</div></div><div class="stat-box"><div class="stat-k">On Patrol (10-8)</div><div class="stat-v" style="color:#34d399;">${onDutyCount}</div></div><div class="stat-box"><div class="stat-k">Off-Duty (10-7)</div><div class="stat-v">${members.length - onDutyCount}</div></div><div class="stat-box"><div class="stat-k">On Leave</div><div class="stat-v">${deptLeaves.length}</div></div></div>
      <div class="grid-3">${['Command Staff','Supervisors','Patrol Officers'].map(grp => { const list = members.filter(m => m.group === grp); return `<div class="rank-col"><div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;color:#93c5fd;text-transform:uppercase;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid #1b263b;"><span>${grp}</span><span>${list.filter(x => x.onDuty).length}/${list.length}</span></div>${list.length ? list.map(u => { const idx = state.roster.indexOf(u); return `<div class="unit-tile"><div><span class="pill-code mono">${u.callsign}</span><div style="font-weight:700;margin-top:4px;">${u.name}</div><div style="font-size:11.5px;color:#64748b;">${u.rank}</div></div><div class="slider ${u.onDuty ? 'on' : ''}" onclick="toggleSlider(${idx})"><div class="track"></div><span>${u.onDuty ? 'On Duty' : 'Off Duty'}</span></div></div>`; }).join('') : '<div style="color:#475569;font-size:12.5px;text-align:center;padding:20px;">No personnel assigned</div>'}</div>`; }).join('')}</div>`;
    } else if (state.subTab === 'roster') {
      sub = `<div class="panel"><div class="panel-top"><h3>${d.name} Roster</h3></div><table><thead><tr><th>Callsign</th><th>Officer</th><th>Discord ID</th><th>Rank</th><th>Toggle</th></tr></thead><tbody>${members.map(u => { const idx = state.roster.indexOf(u); return `<tr><td><span class="pill-code mono">${u.callsign}</span></td><td><strong>${u.name}</strong></td><td class="mono" style="color:#64748b;">${u.discordId}</td><td>${u.rank}</td><td><div class="slider ${u.onDuty ? 'on' : ''}" style="align-items:flex-start;" onclick="toggleSlider(${idx})"><div class="track"></div></div></td></tr>`; }).join('')}</tbody></table></div>`;
    } else if (state.subTab === 'shifts') {
      sub = `<div class="panel"><div class="panel-top"><h3>Live Shift Clock & Duty Hours</h3><span class="live-badge"><span class="live-dot"></span>REAL-TIME STOPWATCH</span></div><table><thead><tr><th>Callsign</th><th>Officer</th><th>Rank</th><th>Status</th><th>Active Shift Timer</th><th>Total Logged Time</th><th>Clock In / Out</th></tr></thead><tbody>${members.map(u => { const idx = state.roster.indexOf(u); return `<tr><td><span class="pill-code mono">${u.callsign}</span></td><td><strong>${u.name}</strong></td><td>${u.rank}</td><td>${u.onDuty ? '<span class="live-badge"><span class="live-dot"></span>On Duty</span>' : '<span style="color:#64748b;">Off-Duty</span>'}</td><td class="shift-timer" data-shift-idx="${idx}" style="font-weight:800;color:${u.onDuty ? '#34d399' : '#64748b'};font-size:14px;">${u.onDuty ? formatDuration(getLiveShiftSec(u)) : '00:00:00'}</td><td class="shift-timer" data-total-idx="${idx}" style="color:#cbd5e1;">${formatDuration((u.pastSeconds || 0) + getLiveShiftSec(u))}</td><td><div class="slider ${u.onDuty ? 'on' : ''}" style="align-items:flex-start;" onclick="toggleSlider(${idx})"><div class="track"></div></div></td></tr>`; }).join('')}</tbody></table></div>`;
    } else if (state.subTab === 'leave') {
      sub = `<div class="panel"><div class="panel-top"><h3>Leave (LOA)</h3></div><div style="display:flex;gap:10px;margin-bottom:16px;"><input id="loaReason" placeholder="Reason..." style="flex:2;"><input id="loaDates" placeholder="Duration" style="flex:1;"><button class="btn-blue" onclick="addLeave()">Submit</button></div>${deptLeaves.length ? deptLeaves.map((l, i) => `<div class="unit-tile"><div><strong>${l.user}</strong> — ${l.reason}</div><div style="display:flex;gap:8px;"><span class="pill-code">${l.dates}</span>${isAdmin() ? `<button class="btn-danger" onclick="removeLeave(${i})">Remove</button>` : ''}</div></div>`).join('') : '<div style="color:#64748b;text-align:center;padding:20px;">No active leave requests.</div>'}</div>`;
    } else if (state.subTab === 'docs') {
      sub = `<div class="panel"><div class="panel-top"><h3>Department SOPs</h3></div><div class="unit-tile"><div><strong>${state.dept} Standard Operating Procedures</strong></div><span class="pill-code">OFFICIAL</span></div></div>`;
    } else if (state.subTab === 'logs') {
      sub = `<div class="panel"><div class="panel-top"><h3>Activity Log</h3></div><table><thead><tr><th>Member</th><th>Action</th><th>Details</th><th>Time</th></tr></thead><tbody>${deptLogs.map(l => `<tr><td><strong>${l.user}</strong></td><td><span class="pill-code mono">${l.action}</span></td><td>${l.detail}</td><td style="color:#64748b;">${l.time}</td></tr>`).join('')}</tbody></table></div>`;
    }
    main = `<div style="margin-bottom:20px;"><span class="pill-code mono">${state.dept} DIVISION</span><h1 style="margin:8px 0 4px;font-size:24px;">${d.name}</h1><p style="margin:0;font-size:13px;color:#64748b;">${d.sub}</p></div><div style="display:flex;gap:8px;border-bottom:1px solid #1b263b;padding-bottom:14px;margin-bottom:24px;flex-wrap:wrap;">${DEPT_TABS.map(([id, lbl]) => `<button class="st-btn ${state.subTab === id ? 'active' : ''}" onclick="openDeptSub('${state.dept}','${id}')">${lbl}</button>`).join('')}</div>${sub}`;
  } else if (state.view === 'codes') {
    main = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;"><div><h1 style="margin:0;font-size:24px;">10-Codes, Alphabet & Response</h1></div><input id="tcSearch" onkeyup="filterCodes()" placeholder="Search 10-code..." style="width:240px;"></div>
    <div class="grid-2"><div class="panel"><div class="panel-top"><h3>10-Codes (10-0 to 10-99)</h3></div><table><tbody id="tcBody">${TEN_CODES.map(([c, m]) => `<tr><td style="width:95px;"><span class="pill-code mono">${c}</span></td><td>${m}</td></tr>`).join('')}</tbody></table></div>
    <div><div class="panel"><div class="panel-top"><h3>Code Response</h3></div><table><tbody>${CODE_RESPONSES.map(([c, m]) => `<tr><td style="width:110px;"><span class="pill-code mono">${c}</span></td><td>${m}</td></tr>`).join('')}</tbody></table></div>
    <div class="panel"><div class="panel-top"><h3>Signals</h3></div><table><tbody>${SIGNALS.map(([c, m]) => `<tr><td style="width:110px;"><span class="pill-code mono">${c}</span></td><td>${m}</td></tr>`).join('')}</tbody></table></div>
    <div class="panel"><div class="panel-top"><h3>Phonetic Alphabet</h3></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">${PHONETIC.map(([l, w]) => `<div style="display:flex;justify-content:space-between;padding:7px 10px;background:#111827;border-radius:6px;font-size:12px;"><strong class="mono" style="color:#60a5fa;">${l}</strong><span>${w}</span></div>`).join('')}</div></div></div></div>`;
  } else if (state.view === 'db') {
    main = `<div class="panel"><div class="panel-top"><h3>Police Database — Citations</h3><button class="btn-blue" onclick="document.getElementById('citModal').classList.add('open')">+ New Citation</button></div><table><thead><tr><th>ID</th><th>Plate</th><th>Violation</th><th>Officer</th><th>Fine</th>${isAdmin() ? '<th>Admin</th>' : ''}</tr></thead><tbody>${state.citations.map(c => `<tr><td><span class="pill-code mono">#${c.id}</span></td><td class="mono"><strong>${c.plate}</strong></td><td>${c.desc}</td><td>${c.officer}</td><td><strong>$${c.fine}</strong></td>${isAdmin() ? `<td><button class="btn-danger" onclick="deleteCitation(${c.id})">Delete</button></td>` : ''}</tr>`).join('')}</tbody></table></div>`;
  } else if (state.view === 'admin' && isAdmin()) {
    main = `<div style="margin-bottom:20px;"><span class="admin-badge">PRIVATE OWNER & STAFF COMMAND</span><h1 style="margin:8px 0 4px;font-size:24px;">Owner Control & Permissions Center</h1></div>
    <div class="grid-2"><div class="panel"><div class="panel-top"><h3>1. Grant / Revoke Website Admin Powers</h3></div><div style="display:flex;gap:8px;margin-bottom:14px;"><input id="admName" placeholder="Username" style="flex:1;"><input id="admId" placeholder="Discord ID" style="flex:1;"><button class="btn-blue" onclick="grantAdmin()">Grant</button></div>${state.admins.map(a => `<div class="unit-tile"><div><strong>${a.name}</strong> <span class="mono" style="font-size:11px;color:#64748b;">(${a.discordId})</span></div>${a.discordId === OWNER_ID ? '<span class="admin-badge">OWNER</span>' : `<button class="btn-danger" onclick="revokeAdmin('${a.discordId}')">Revoke</button>`}</div>`).join('')}</div>
    <div class="panel"><div class="panel-top"><h3>2. Discord Server Roles & Webhook Sync</h3></div><div style="display:flex;flex-direction:column;gap:8px;">
  <input id="cfgGuild" placeholder="JSFR Server (Guild) ID" value="${state.config.guildId || ""}">
  <input id="cfgHook" placeholder="Discord Webhook URL (Logs & Alerts)" value="${state.config.webhookUrl || ""}">
  <div style="font-size:11px;font-weight:700;color:#93c5fd;margin-top:4px;">DISCORD ROLE IDs (Auto-assigns officers on login):</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
    <input id="roleOWNER" placeholder="Owner / High Command Role ID" value="${(state.config.roleMap||{}).OWNER || ""}">
    <input id="roleFMPD" placeholder="Fort Myers PD Role ID" value="${(state.config.roleMap||{}).FMPD || ""}">
    <input id="roleLCSO" placeholder="Lee County Sheriff Role ID" value="${(state.config.roleMap||{}).LCSO || ""}">
    <input id="roleFHP" placeholder="FL Highway Patrol Role ID" value="${(state.config.roleMap||{}).FHP || ""}">
    <input id="roleSCSO" placeholder="Sarasota Sheriff Role ID" value="${(state.config.roleMap||{}).SCSO || ""}">
    <input id="roleSPD" placeholder="Sarasota PD Role ID" value="${(state.config.roleMap||{}).SPD || ""}">
    <input id="roleSCFD" placeholder="Sarasota Fire/EMS Role ID" value="${(state.config.roleMap||{}).SCFD || ""}">
  </div>
  <button class="btn-blue" onclick="saveRoleMap()">Save Discord Role Sync & Webhook</button>
</div></div></div>
    <div class="panel"><div class="panel-top"><h3>3. Add / Remove Department Personnel</h3></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:16px;"><input id="oName" placeholder="Username"><input id="oId" placeholder="Discord ID"><select id="oDept">${Object.keys(DEPTS).map(k => `<option value="${k}">${k}</option>`).join('')}</select><select id="oGroup"><option>Command Staff</option><option>Supervisors</option><option selected>Patrol Officers</option></select><input id="oRank" placeholder="Rank"><input id="oCall" placeholder="Callsign"><button class="btn-blue" onclick="addOfficer()">+ Add</button></div><table><thead><tr><th>Dept</th><th>Callsign</th><th>Officer</th><th>Rank</th><th>Action</th></tr></thead><tbody>${state.roster.map((u, i) => `<tr><td><span class="pill-code mono">${u.dept}</span></td><td class="mono">${u.callsign}</td><td><strong>${u.name}</strong></td><td>${u.rank}</td><td><button class="btn-danger" onclick="removeOfficer(${i})">Remove</button></td></tr>`).join('')}</tbody></table></div>`;
  }

  root.innerHTML = `<div class="shell"><aside class="sidebar"><div><div class="brand"><div class="brand-badge">JSFR</div><div><div style="font-weight:800;font-size:15px;">JSFR MDT</div><div style="font-size:11px;color:#64748b;">Southwest Florida RP</div></div></div><div class="sec-lbl">Terminal</div>
  <button class="nav-btn ${state.view === 'mdt' ? 'active' : ''}" onclick="state.view='mdt';render()">Active Dispatch MDT</button>
  <button class="nav-btn ${state.view === 'db' ? 'active' : ''}" onclick="state.view='db';render()">Police Database</button>
  <button class="nav-btn ${state.view === 'codes' ? 'active' : ''}" onclick="state.view='codes';render()"><span>10-Codes & Signals</span><span class="pill-code">10-99</span></button>
  ${isAdmin() ? `<button class="nav-btn ${state.view === 'admin' ? 'active' : ''}" onclick="state.view='admin';render()"><span>Owner Panel</span><span class="admin-badge">STAFF</span></button>` : ''}
  <div class="sec-lbl">Departments</div>${Object.keys(DEPTS).map(k => `<div class="dept-wrap ${state.openDept === k ? 'open' : ''}"><button class="nav-btn ${state.view === 'dept' && state.dept === k ? 'active' : ''}" onclick="clickDept('${k}')"><span>${DEPTS[k].short}</span><span style="display:flex;align-items:center;gap:6px;"><span class="pill-code">${k}</span><span class="chevron">›</span></span></button><div class="sub-list"><div class="sub-inner">${DEPT_TABS.map(([id, lbl]) => `<button class="sub-item ${state.view === 'dept' && state.dept === k && state.subTab === id ? 'active' : ''}" onclick="openDeptSub('${k}','${id}')">${lbl}</button>`).join('')}</div></div></div>`).join('')}</div>
  <div style="border-top:1px solid #182133;padding-top:14px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:700;font-size:13px;">${state.user.username}</div><div style="font-size:11px;color:#64748b;">${state.myStatus}</div></div><button class="btn-dark" style="padding:6px 10px;font-size:11px;" onclick="signOut()">Exit</button></div></aside>
  <main class="main">${(state.signal100 || topCall) ? `<div class="alert-strip"><div><div style="font-size:10.5px;font-weight:800;color:#fca5a5;">${state.signal100 ? '🚨 SIGNAL 100 ACTIVE' : '🚨 PRIORITY CALL #' + topCall.id}</div><div style="font-size:15px;font-weight:800;">${topCall ? topCall.code + ' — ' + topCall.loc : 'Emergency Traffic Only'}</div></div><div style="display:flex;gap:8px;"><button class="btn-dark" onclick="state.signal100=!state.signal100;save();render()">${state.signal100 ? 'Lift Signal 100' : 'Signal 100'}</button>${topCall ? `<button class="btn-dark" onclick="clearCall(${topCall.id})">Code 4</button>` : ''}</div></div>` : ''}
  <div class="mdt-header"><div style="display:flex;align-items:center;gap:10px;"><button onclick="editCallsign()" class="pill-code mono" style="font-size:13px;padding:6px 12px;border:1px solid #3b82f6;cursor:pointer;">${state.dept} • ${myCallsign} ✎</button><span class="mono" style="font-size:12px;color:#93c5fd;background:#0a1326;padding:6px 10px;border-radius:6px;border:1px solid #1e3a8a;" id="mdtLiveClock">${new Date().toTimeString().split(' ')[0]}</span><button class="btn-dark" style="padding:6px 11px;font-size:11.5px;" onclick="state.inRTO=!state.inRTO;save();render()">${state.inRTO ? '🎙️ In #RTO' : 'Join #RTO'}</button></div><div class="status-bar">${quickStatuses.map(s => `<button class="st-btn ${state.myStatus === s ? 'active' : ''}" onclick="setStatus('${s}')">${s}</button>`).join('')}<button class="st-btn panic ${state.myStatus.includes('10-99') ? 'active' : ''}" onclick="setStatus('10-99 Officer in Distress/Down')">10-99 PANIC</button></div></div>${main}</main></div>
  <div class="modal" id="emModal"><div class="modal-box"><h3 style="margin:0;">Dispatch Priority Call</h3><input id="cCode" placeholder="10-Code & Call Type"><input id="cLoc" placeholder="Location / Postal"><input id="cDesc" placeholder="Details..."><div style="display:flex;gap:8px;"><button class="btn-blue" style="flex:1;" onclick="addCall()">Broadcast</button><button class="btn-dark" onclick="document.getElementById('emModal').classList.remove('open')">Cancel</button></div></div></div>
  <div class="modal" id="citModal"><div class="modal-box"><h3 style="margin:0;">Issue Citation</h3><input id="citPlate" placeholder="License Plate"><input id="citDesc" placeholder="Violation"><input id="citFine" type="number" value="500"><div style="display:flex;gap:8px;"><button class="btn-blue" style="flex:1;" onclick="addCitation()">Submit</button><button class="btn-dark" onclick="document.getElementById('citModal').classList.remove('open')">Cancel</button></div></div></div>`;
}

(function enforceTabSecurity() {
  const active = sessionStorage.getItem('jsfr_active_user');
  if (!active && !window.location.hash.includes('access_token=')) {
    state.user = null;
  } else if (active) {
    state.user = JSON.parse(active);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.user) {
      sessionStorage.removeItem('jsfr_active_user');
      state.user = null;
      render();
    }
  });
})();

document.addEventListener('DOMContentLoaded', () => { handleOAuth(); render(); });
