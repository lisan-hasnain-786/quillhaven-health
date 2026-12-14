// Booking flow. Everything stays in memory: no <form>, no network, no storage.
// The missing labels, announcements and focus moves are deliberate (see README).
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const HOLD = Number(params.get('hold')) || 300; // seconds a chosen time is held
const WARN = Math.min(60, Math.floor(HOLD / 2));

const NAMES = ['Sign in', 'Provider', 'Time', 'Your details', 'Health', 'Review'];
const DOCTORS = [
  { id: 'p1001', name: 'Dr. Priya Castellan', spec: 'Family medicine', place: 'Harbor Street', stars: 5, video: true },
  { id: 'p1002', name: 'Dr. Tobias Wren', spec: 'Internal medicine', place: 'North Ridge', stars: 4, video: false },
  { id: 'p1003', name: 'Dr. Amara Feld', spec: 'Family medicine', place: 'North Ridge', stars: 5, video: true },
  { id: 'p1004', name: 'Dr. Hugo Marsh', spec: 'Dermatology', place: 'Harbor Street', stars: 4, video: true },
  { id: 'p1005', name: 'Dr. Lena Ortiz-Bell', spec: 'Pediatrics', place: 'Harbor Street', stars: 5, video: false },
  { id: 'p1006', name: 'Dr. Samir Vale', spec: 'Cardiology', place: 'North Ridge', stars: 4, video: false },
];
const TIMES = ['8:20', '9:00', '9:40', '10:20', '11:00', '1:30', '2:10', '2:50', '3:30', '4:10'];
const INSURERS = ['Tidewell Mutual', 'Bramblegate Health Plan', 'Northlamp Assurance', 'Self-pay'];
const SPECS = ['All specialties', ...new Set(DOCTORS.map((d) => d.spec))];

const today = new Date();
today.setHours(0, 0, 0, 0);
let state;
let step = 0;
let month;
const taken = new Set();
let holdLeft = 0;

function reset() {
  state = { email: 'alex.rivers@example.com', pass: 'demo-password', c0: '4', c1: '0', c2: '8', c3: '2', c4: '1', c5: '7', spec: SPECS[0], q: '' };
  month = new Date(today.getFullYear(), today.getMonth(), 1);
  holdLeft = 0;
  taken.clear();
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const iso = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const nice = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};
const doctor = () => DOCTORS.find((d) => d.id === state.doc);

/* ---------- building blocks ---------- */
// The label is only text beside the field: nothing connects them (1.3.1, 3.3.2).
const field = (key, label, attrs = '') =>
  `<div><div class="lab">${label}</div><input data-k="${key}" value="${esc(state[key])}" ${attrs}><div class="err" data-err="${key}"></div></div>`;
const hinted = (key, hint, attrs = '') =>
  `<div><input data-k="${key}" value="${esc(state[key])}" placeholder="${hint}" ${attrs}><div class="err" data-err="${key}"></div></div>`;
const pills = (key, options) =>
  `<div class="seg">${options.map((o) => `<div class="opt${state[key] === o ? ' on' : ''}" data-pick="${key}" data-v="${o}">${o}</div>`).join('')}</div>`;
const combo = (key, options, blank) =>
  `<div class="combo"><div class="face" data-open="${key}"><span>${esc(state[key] || blank)}</span><span>▾</span></div>
   <ul hidden data-list="${key}">${options.map((o) => `<li data-pick="${key}" data-v="${o}">${o}</li>`).join('')}</ul></div>`;
const check = (key, text) => `<div class="check${state[key] ? ' on' : ''}" data-tog="${key}"><i></i><div>${text}</div></div>`;
const select = (key, options, first) =>
  `<select data-k="${key}"><option value="">${first}</option>${options.map((o) => `<option${state[key] === String(o) ? ' selected' : ''}>${o}</option>`).join('')}</select>`;
const nav = (next, label = 'Continue') =>
  `<div class="actions">${step > 0 ? '<div class="btn ghost" data-act="back">Back</div>' : '<span></span>'}<div class="btn" data-act="${next}">${label}</div></div>`;

/* ---------- steps ---------- */
const VIEWS = [
  () => `<h1 class="title">Appointment</h1><p>Sign in to continue. Demo details are already filled in.</p>
    <div class="narrow">
      <div style="margin-top:16px">${hinted('email', 'Email')}</div>
      <div style="margin-top:12px">${hinted('pass', 'Password', 'class="mask" autocomplete="off"')}</div>
      <p class="sub">Enter the code we sent you</p>
      <div class="digits">${[0, 1, 2, 3, 4, 5].map((i) => `<input data-k="c${i}" value="${esc(state['c' + i])}" maxlength="1" data-hop>`).join('')}</div>
      <div class="err" data-err="code"></div>
    </div>${nav('next', 'Sign in')}`,

  () => `<div class="title">Choose your provider</div>
    <div class="grid2">
      <div>${hinted('q', 'Search by name or clinic')}</div>
      <div>${combo('spec', SPECS, 'Specialty')}</div>
    </div>
    <p class="hint" id="found" style="margin-top:10px"></p>
    <p class="hint"><span class="green"></span> Accepting new patients <span class="tip">&nbsp;ⓘ<span>Providers without a green dot only see existing patients.</span></span></p>
    <div id="docs"></div><div class="err" data-err="doc"></div>${nav('next')}`,

  () => `<div class="title">When would you like to come in?</div>
    <p class="hint">Faded days are unavailable. Times may be taken by other patients while you decide.</p>
    <div id="cal"></div><div id="times"></div><div class="err" data-err="time"></div>${nav('next')}`,

  () => `<div class="title">About you</div>
    <div class="grid2">${field('first', 'First name')}${field('last', 'Last name')}</div>
    <div class="lab" style="margin-top:14px">Date of birth</div>
    <div class="grid2" style="grid-template-columns:2fr 1fr 1fr;margin-top:0">
      ${select('dm', ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], 'MM')}
      ${select('dd', Array.from({ length: 31 }, (_, i) => i + 1), 'DD')}
      ${select('dy', Array.from({ length: 90 }, (_, i) => today.getFullYear() - 18 - i), 'YYYY')}
    </div><div class="err" data-err="dob"></div>
    <div class="lab" style="margin-top:14px">Sex assigned at birth</div>${pills('sex', ['Female', 'Male', 'Prefer not to say'])}<div class="err" data-err="sex"></div>
    <div class="lab" style="margin-top:14px">Mobile number</div>
    <div class="digits">
      <input data-k="ph1" value="${esc(state.ph1)}" maxlength="3" data-hop style="width:70px">
      <input data-k="ph2" value="${esc(state.ph2)}" maxlength="3" data-hop style="width:70px">
      <input data-k="ph3" value="${esc(state.ph3)}" maxlength="4" style="width:90px">
    </div><div class="err" data-err="phone"></div>
    <div class="sub">Insurance</div>
    <div class="grid2">
      <div><div class="lab">Insurer</div>${combo('insurer', INSURERS, 'Select')}<div class="err" data-err="insurer"></div></div>
      <div><div class="lab">Member ID <span class="tip">ⓘ<span>Find it here:<img src="img/card-help.svg"></span></span></div>
        <input data-k="member" value="${esc(state.member)}" placeholder="XXX-000000"><div class="err" data-err="member"></div></div>
    </div>${nav('next')}`,

  () => `<div class="title">A few health questions</div>
    <div class="q"><div class="lab">What is the main reason for your visit?</div>
      <textarea data-k="reason" rows="2">${esc(state.reason)}</textarea><div class="err" data-err="reason"></div></div>
    <div class="q"><div class="row"><span>Do you have chest pain or trouble breathing today?</span>${pills('chest', ['Yes', 'No'])}</div>
      <div class="err" data-err="chest"></div><div class="urgent" id="urgent" hidden><b>Call 911 now.</b> Do not wait for this appointment. You can still finish booking a follow-up.</div></div>
    <div class="q"><div class="row"><span>Do you take any medicines?</span>${pills('meds', ['Yes', 'No'])}</div>
      <div class="err" data-err="meds"></div><div id="medbox" hidden style="margin-top:10px"><textarea data-k="medlist" rows="2" placeholder="Name and dose">${esc(state.medlist)}</textarea></div></div>
    <div class="q"><div class="lab">Any of these? Select all that apply.</div>
      ${['Diabetes', 'High blood pressure', 'Asthma', 'Pregnancy'].map((c) => check('has' + c, c)).join('')}</div>
    <div class="q"><div class="lab">How bad is any pain right now?</div>
      <div class="pain">${Array.from({ length: 11 }, (_, i) => `<div data-pick="pain" data-v="${i}" class="${state.pain === String(i) ? 'on' : ''}" style="background:hsl(${120 - i * 12} 65% 55%)"></div>`).join('')}</div>
      <div class="hint">Green is none, red is the worst.</div><div class="err" data-err="pain"></div></div>${nav('next')}`,

  () => {
    const d = doctor();
    const rows = [
      ['Provider', d.name, 1], ['Clinic', d.place, 1], ['When', `${nice(state.date)} at ${state.time}`, 2],
      ['Patient', `${state.first} ${state.last}`, 3], ['Date of birth', `${state.dm} ${state.dd}, ${state.dy}`, 3],
      ['Mobile', `(${state.ph1}) ${state.ph2}-${state.ph3}`, 3], ['Insurer', state.insurer, 3], ['Reason', state.reason, 4],
    ];
    // Three separate columns: read in order it is all labels, then all values, then eight "Edit"s (1.3.2).
    return `<div class="title">Check and sign</div>
      <div class="review">
        <div class="l">${rows.map((r) => `<div>${r[0]}</div>`).join('')}</div>
        <div>${rows.map((r) => `<div>${esc(r[1])}</div>`).join('')}</div>
        <div>${rows.map((r) => `<div><a href="#" data-go="${r[2]}">Edit</a></div>`).join('')}</div>
      </div>
      <div class="sub">Consent to treat</div>
      <div class="legal">I consent to examination and routine treatment by Quillhaven Health clinicians. I understand that no result is guaranteed. I agree that my insurer may be billed and that I am responsible for any amount it does not pay. Visits cancelled with less than 24 hours notice may be charged $35. This text is invented for a demonstration and is not a real agreement.</div>
      ${check('agree', 'I have read and agree')}<div class="err" data-err="agree"></div>
      <div class="lab" style="margin-top:16px">Confirm your date of birth (MM/DD/YYYY)</div>
      <div class="narrow">${hinted('dob2', '')}</div>
      <div class="lab" style="margin-top:14px">Sign in the box</div>
      <canvas id="sign" width="420" height="120"></canvas><div class="err" data-err="sign"></div>${nav('book', 'Book appointment')}`;
  },
];

/* ---------- drawing ---------- */
function render() {
  $('steps').innerHTML = NAMES.map((n, i) => `<div class="${i === step ? 'on' : ''}">${n}</div>`).join('');
  $('stage').innerHTML = VIEWS[step]();
  if (step === 1) drawDocs();
  if (step === 2) { drawCal(); drawTimes(); }
  if (step === 4) branches();
  if (step === 5) pad();
  slip();
  window.scrollTo(0, 0); // the view jumps to the top, but focus is not moved (2.4.3)
}

function slip() {
  const d = state.doc && doctor();
  $('slip').innerHTML = `<h3>Your visit</h3>
    <div class="k">Provider</div><div>${d ? d.name : 'Not chosen'}</div>
    <div class="k">Time</div><div>${state.time ? `${nice(state.date)}, ${state.time}` : 'Not chosen'}</div>
    <div class="k">Insurance</div><div>${state.insurer || 'Not added'}</div>
    <div class="k">Estimated copay</div><div>${state.insurer ? (state.insurer === 'Self-pay' ? '$140' : '$25') : '—'}</div>
    ${holdLeft ? '<div class="hold">Held for <span id="hold"></span></div>' : ''}`;
  clockText();
}
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function clockText() { if ($('hold')) $('hold').textContent = mmss(holdLeft); }

function drawDocs() {
  const q = (state.q || '').toLowerCase();
  const list = DOCTORS.filter((d) => (state.spec === SPECS[0] || d.spec === state.spec) && `${d.name} ${d.place}`.toLowerCase().includes(q));
  $('found').textContent = `${list.length} providers found`;
  $('docs').innerHTML = list.map((d) => `
    <div class="doc${state.doc === d.id ? ' on' : ''}">
      <img src="img/${d.id}.svg">
      <div><b>${d.name}</b> ${d.id === 'p1002' || d.id === 'p1006' ? '' : '<span class="green"></span>'}<br>${d.spec}, ${d.place}<br>
        <span class="stars">${'★'.repeat(d.stars)}${'☆'.repeat(5 - d.stars)}</span>
        ${d.video ? '<svg aria-hidden="true" width="18" height="14" viewBox="0 0 18 14" fill="#0b6e69"><path d="M0 1h12v12H0zM13 5l5-3v10l-5-3z"/></svg>' : ''}</div>
      <div class="btn ghost" data-doc="${d.id}">${state.doc === d.id ? 'Selected' : 'Select'}</div>
    </div>`).join('');
}

const openDay = (d) => d > today && d < new Date(today.getTime() + 60 * 864e5) && d.getDay() % 6 !== 0;
function drawCal() {
  const y = month.getFullYear();
  const m = month.getMonth();
  const blanks = '<div></div>'.repeat(month.getDay());
  const days = Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
    const d = new Date(y, m, i + 1);
    const open = openDay(d);
    return `<div class="day${open ? ' open' : ''}${state.date === iso(d) ? ' on' : ''}" ${open ? `data-day="${iso(d)}"` : ''}>${i + 1}</div>`;
  }).join('');
  $('cal').innerHTML = `<div class="month"><div data-month="-1">‹</div><span>${month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span><div data-month="1">›</div></div>
    <div class="cal">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((x) => `<div class="dow">${x}</div>`).join('')}${blanks}${days}</div>`;
}

const slotKey = (t) => `${state.date} ${t}`;
function drawTimes() {
  if (!state.date) { $('times').innerHTML = ''; return; }
  const seed = Number(state.date.split('-')[2]);
  $('times').innerHTML = `<p class="sub">Times</p><p class="hint">${2 + (Date.now() / 4000 | 0) % 5} other people are looking at this day</p>
    <div class="slots">${TIMES.map((t, i) => {
      const gone = (i + seed) % 4 === 0 || taken.has(slotKey(t));
      return `<div class="slot${gone ? ' gone' : ''}${state.time === t ? ' on' : ''}" ${gone ? '' : `data-time="${t}"`}>${t}</div>`;
    }).join('')}</div>`;
}

// Times vanish while you are choosing, without a word.
setInterval(() => {
  if (step !== 2 || !state.date) return;
  const free = [...document.querySelectorAll('[data-time]')].map((e) => e.dataset.time).filter((t) => t !== state.time);
  if (free.length > 3) taken.add(slotKey(free[Math.floor(Math.random() * free.length)]));
  drawTimes();
}, 6000);

function branches() {
  $('urgent').hidden = state.chest !== 'Yes';
  $('medbox').hidden = state.meds !== 'Yes';
}

function pad() {
  const c = $('sign');
  const g = c.getContext('2d');
  g.lineWidth = 2;
  g.strokeStyle = '#102a30';
  let down = false;
  const at = (e) => {
    const r = c.getBoundingClientRect();
    return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height];
  };
  c.onpointerdown = (e) => { down = true; c.setPointerCapture(e.pointerId); g.beginPath(); g.moveTo(...at(e)); };
  c.onpointermove = (e) => { if (down) { g.lineTo(...at(e)); g.stroke(); state.signed = true; } };
  c.onpointerup = () => { down = false; };
}

/* ---------- validation: shown in red, never announced, never linked to the field ---------- */
function problems() {
  const s = state;
  const out = {};
  const need = (ok, key, text) => { if (!ok) out[key] = text; };
  if (step === 0) {
    need(s.email, 'email', 'Required');
    need(s.pass, 'pass', 'Required');
    need([0, 1, 2, 3, 4, 5].every((i) => s['c' + i]), 'code', 'Invalid code');
  }
  if (step === 1) need(s.doc, 'doc', 'Please make a selection');
  if (step === 2) need(s.time, 'time', 'Please make a selection');
  if (step === 3) {
    need(s.first, 'first', 'Required');
    need(s.last, 'last', 'Required');
    need(s.dm && s.dd && s.dy, 'dob', 'Invalid date');
    need(s.sex, 'sex', 'Required');
    need(/^\d{3}$/.test(s.ph1) && /^\d{3}$/.test(s.ph2) && /^\d{4}$/.test(s.ph3), 'phone', 'Invalid number');
    need(s.insurer, 'insurer', 'Required');
    need(s.insurer === 'Self-pay' || /^[A-Z]{3}-\d{6}$/.test(s.member || ''), 'member', 'Invalid format');
  }
  if (step === 4) {
    need((s.reason || '').trim(), 'reason', 'Required');
    need(s.chest, 'chest', 'Required');
    need(s.meds, 'meds', 'Required');
    need(s.pain !== undefined, 'pain', 'Required');
  }
  if (step === 5) {
    need(s.agree, 'agree', 'Required');
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const want = [months.indexOf(s.dm) + 1, Number(s.dd), Number(s.dy)].join('/');
    need((s.dob2 || '').split('/').map(Number).join('/') === want, 'dob2', 'Does not match');
    need(s.signed, 'sign', 'Signature required');
  }
  return out;
}

function valid() {
  const bad = problems();
  document.querySelectorAll('[data-err]').forEach((e) => { e.textContent = bad[e.dataset.err] || ''; });
  document.querySelectorAll('[data-k]').forEach((e) => e.classList.toggle('wrong', e.dataset.k in bad));
  return Object.keys(bad).length === 0;
}

/* ---------- actions ---------- */
function toast(text) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = text;
  document.body.append(t);
  setTimeout(() => t.remove(), 3500);
}

function book() {
  holdLeft = 0;
  $('timeout').hidden = true;
  $('stage').innerHTML = '<div class="spin"></div>';
  $('slip').hidden = true;
  step = 6;
  $('steps').innerHTML = '';
  setTimeout(() => {
    const d = doctor();
    // The reference number is drawn as a hidden graphic, so it cannot be read or copied.
    $('stage').innerHTML = `<div class="title">You're booked</div>
      <p>${d.name}, ${nice(state.date)} at ${state.time}, ${d.place}.</p>
      <p class="sub">Your reference</p>
      <svg aria-hidden="true" width="220" height="46"><rect width="220" height="46" rx="8" fill="#eef4f3"/><text x="110" y="30" text-anchor="middle" font-size="20" font-weight="bold" fill="#102a30">QH-7K42-19</text></svg>
      <p style="margin:14px 0">Arrive 15 minutes early with your insurance card.</p>
      <div style="display:flex;gap:14px">${['M5 6h14v14H5zM5 10h14M12 12v6M9 15h6', 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z', 'M12 4v11M8 11l4 4 4-4M5 20h14'].map((p) => `<div class="btn ghost" data-act="pretend"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0b6e69" stroke-width="2"><path d="${p}"/></svg></div>`).join('')}</div>
      <p class="hint" style="margin-top:18px">This is a demo. Nothing was booked, sent or saved.</p>
      <p><a href="index.html">Done</a></p>`;
    toast('Confirmation sent to your email (pretend)');
  }, 2500);
}

function go(n) { step = n; $('banner').innerHTML = ''; render(); }

document.addEventListener('click', (e) => {
  const hit = (sel) => e.target.closest(sel);
  let el;
  if (!hit('.combo')) document.querySelectorAll('[data-list]').forEach((l) => { l.hidden = true; });
  if (hit('#cookie-ok')) $('cookie').remove();
  else if ((el = hit('[data-open]'))) {
    const list = document.querySelector(`[data-list="${el.dataset.open}"]`);
    list.hidden = !list.hidden;
  } else if ((el = hit('[data-pick]'))) {
    const { pick, v } = el.dataset;
    state[pick] = v;
    if (el.closest('.combo')) {
      el.closest('.combo').querySelector('.face span').textContent = v;
      el.parentElement.hidden = true;
      if (pick === 'spec') drawDocs();
    } else {
      [...el.parentElement.children].forEach((c) => c.classList.toggle('on', c === el));
    }
    if (step === 4) branches();
    slip();
  } else if ((el = hit('[data-tog]'))) {
    state[el.dataset.tog] = el.classList.toggle('on');
  } else if ((el = hit('[data-doc]'))) {
    state.doc = el.dataset.doc;
    drawDocs();
    slip();
  } else if ((el = hit('[data-month]'))) {
    month = new Date(month.getFullYear(), month.getMonth() + Number(el.dataset.month), 1);
    drawCal();
  } else if ((el = hit('[data-day]'))) {
    state.date = el.dataset.day;
    state.time = '';
    holdLeft = 0;
    drawCal();
    drawTimes();
    slip();
  } else if ((el = hit('[data-time]'))) {
    state.time = el.dataset.time;
    holdLeft = HOLD;
    drawTimes();
    slip();
    toast(`${state.time} is held for you`);
  } else if ((el = hit('[data-go]'))) {
    e.preventDefault();
    go(Number(el.dataset.go));
  } else if ((el = hit('[data-act]'))) {
    const act = el.dataset.act;
    if (act === 'back') go(step - 1);
    else if (act === 'pretend') toast('Done (pretend)');
    else if (valid()) {
      if (act === 'book') book();
      // Coming back from an earlier step, or after a timeout, carries on from there.
      else go(step + 1);
    }
  }
});

document.addEventListener('input', (e) => {
  const k = e.target.dataset.k;
  if (!k) return;
  state[k] = e.target.value;
  // Focus jumps to the next box by itself (3.2.2).
  if ('hop' in e.target.dataset && e.target.value.length === e.target.maxLength) e.target.nextElementSibling?.focus();
  if (k === 'q') drawDocs();
});

// The held time runs out. The warning is not a real dialog and takes no focus.
setInterval(() => {
  if (!holdLeft) return;
  holdLeft -= 1;
  clockText();
  $('left').textContent = holdLeft;
  if (holdLeft <= WARN) $('timeout').hidden = false;
  if (holdLeft === 0) {
    $('timeout').hidden = true;
    state.time = '';
    state.signed = false;
    go(2);
    $('banner').innerHTML = '<div class="notice">Your held time expired. Please choose another.</div>';
  }
}, 1000);
$('keep').onclick = () => { holdLeft = HOLD; $('timeout').hidden = true; };

// Chat bubble that pops up a message on its own.
setTimeout(() => {
  $('chat-msg').hidden = false;
  $('chat-msg').textContent = 'Hi! Need help booking? Flu shots are walk-in this week.';
}, 15000);
$('chat').onclick = () => { $('chat-msg').hidden = !$('chat-msg').hidden; };

// Presenter helper: fill the current step so a demo can move quickly.
function fill(n) {
  const s = state;
  if (n === 1) s.doc = 'p1001';
  if (n === 2) {
    const d = new Date(today);
    do d.setDate(d.getDate() + 1); while (!openDay(d));
    month = new Date(d.getFullYear(), d.getMonth(), 1);
    s.date = iso(d);
    const seed = d.getDate();
    s.time = TIMES.find((t, i) => (i + seed) % 4 !== 0 && !taken.has(slotKey(t)));
    holdLeft = HOLD;
  }
  if (n === 3) Object.assign(s, { first: 'Alex', last: 'Rivers', dm: 'March', dd: '14', dy: '1988', sex: 'Prefer not to say', ph1: '555', ph2: '010', ph3: '0177', insurer: 'Tidewell Mutual', member: 'TWM-482915' });
  if (n === 4) Object.assign(s, { reason: 'Cough for two weeks', chest: 'No', meds: 'No', pain: '2' });
  if (n === 5) Object.assign(s, { agree: true, dob2: '03/14/1988' }); // the signature is left for the presenter
}
$('sample').onclick = () => {
  if (step > 5) return;
  fill(step);
  render();
};

// ?step=3 jumps ahead with the earlier steps filled in.
reset();
step = Math.min(5, Math.max(0, Number(params.get('step')) || 0));
for (let n = 1; n < step; n++) fill(n);
render();
