// ═══════════════════════════════════════
// STATE — single source of truth
// ═══════════════════════════════════════
const state = {
  profile: {
    firstName: 'Manish', lastName: 'Kumar',
    email: 'man@gmail.com', phone: '+91 98765 43210',
    studentId: 'CS2021045', department: 'Computer Science',
    year: '3rd Year', attendance: 87
  },
  currentPassword: 'abc@1234',
  timetable: [
    { time:'09:00', day:'Monday',    subject:'Data Structures',   room:'LH-101', teacher:'Dr. Priya Nair' },
    { time:'11:00', day:'Monday',    subject:'Mathematics',       room:'LH-203', teacher:'Prof. Ramesh' },
    { time:'09:00', day:'Tuesday',   subject:'Operating Systems', room:'LH-105', teacher:'Dr. Anand Kumar' },
    { time:'14:00', day:'Tuesday',   subject:'DBMS',              room:'Lab-2',  teacher:'Ms. Kavitha' },
    { time:'10:00', day:'Wednesday', subject:'Computer Networks', room:'LH-301', teacher:'Dr. Suresh' },
    { time:'09:00', day:'Thursday',  subject:'Data Structures',   room:'LH-101', teacher:'Dr. Priya Nair' },
    { time:'11:00', day:'Thursday',  subject:'Software Engg.',    room:'LH-202', teacher:'Prof. Sharma' },
    { time:'10:00', day:'Friday',    subject:'Mathematics',       room:'LH-203', teacher:'Prof. Ramesh' },
    { time:'14:00', day:'Friday',    subject:'DBMS Lab',          room:'Lab-3',  teacher:'Ms. Kavitha' },
  ],
  exams: [
    { subject:'Data Structures',   date:'2026-04-18', time:'09:00', venue:'Exam Hall A' },
    { subject:'Mathematics',       date:'2026-04-22', time:'09:00', venue:'Exam Hall B' },
    { subject:'Operating Systems', date:'2026-04-25', time:'14:00', venue:'Exam Hall A' },
    { subject:'DBMS',              date:'2026-04-29', time:'09:00', venue:'Exam Hall C' },
  ],
  assignments: [
    { title:'AVL Tree Implementation',   subject:'Data Structures',   due:'2026-04-10', status:'pending',   desc:'' },
    { title:'Calculus Problem Set 3',    subject:'Mathematics',       due:'2026-04-08', status:'pending',   desc:'' },
    { title:'Process Scheduling Report', subject:'Operating Systems', due:'2026-03-30', status:'submitted', desc:'' },
    { title:'ER Diagram — Library DB',   subject:'DBMS',              due:'2026-03-25', status:'submitted', desc:'' },
    { title:'OSI Model Presentation',    subject:'Computer Networks', due:'2026-04-15', status:'pending',   desc:'' },
    { title:'Software Requirement Spec', subject:'Software Engg.',    due:'2026-03-20', status:'submitted', desc:'' },
    { title:'Graph Algorithms Analysis', subject:'Data Structures',   due:'2026-04-05', status:'late',      desc:'' },
  ],
  subjects: [
    { subj:'Data Structures',   score:82 },
    { subj:'Mathematics',       score:54 },
    { subj:'Operating Systems', score:76 },
    { subj:'DBMS',              score:88 },
    { subj:'Computer Networks', score:67 },
    { subj:'Software Engg.',    score:91 },
  ],
  tasks: {
    high: [
      { title:'Study for OS Exam',            due:'2026-04-12', done:false },
      { title:'Submit AVL Tree Assignment',   due:'2026-04-10', done:false },
    ],
    med: [
      { title:'Complete Calculus Problem Set',due:'2026-04-08', done:false },
      { title:'Read Chapter 7 — Networks',   due:'2026-04-14', done:true  },
    ],
    low: [
      { title:'Organize class notes',            due:'', done:true  },
      { title:'Download lecture slides for DBMS',due:'', done:false },
    ]
  },
  materials: [
    { title:'Data Structures Lecture Notes', subject:'Data Structures',   type:'PDF' },
    { title:'Calculus Formula Sheet',        subject:'Mathematics',       type:'PDF' },
    { title:'OS Process Scheduling Video',   subject:'Operating Systems', type:'VID' },
    { title:'DBMS ER Diagram Guide',         subject:'DBMS',              type:'DOC' },
    { title:'Network Layers Overview',       subject:'Computer Networks', type:'PDF' },
    { title:'Software Design Patterns',      subject:'Software Engg.',    type:'DOC' },
  ],
  points: 0,
  notifCount: 0,
};

// ═══════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════
function formatDate(str) {
  if (!str) return '—';
  return new Date(str).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}
function todayStr() { return new Date().toISOString().split('T')[0]; }
function getFullName() {
  return `${state.profile.firstName} ${state.profile.lastName}`.trim() || 'Student';
}

// ═══════════════════════════════════════
// PASSWORD VISIBILITY TOGGLE
// ═══════════════════════════════════════
window.togglePwVisibility = function(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  if (inp.type === 'password') { inp.type = 'text'; btn.textContent = '🙈'; }
  else                          { inp.type = 'password'; btn.textContent = '👁'; }
};

// ═══════════════════════════════════════
// LOGIN
// ═══════════════════════════════════════
document.getElementById('loginBtn').addEventListener('click', doLogin);
document.getElementById('loginPass').addEventListener('keypress', e => { if (e.key === 'Enter') doLogin(); });

function doLogin() {
  const id = document.getElementById('loginEmail').value.trim();
  const pw = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');
  if (id === 'man@gmail.com' && pw === state.currentPassword) {
    err.classList.add('hidden');
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    initDashboard();
  } else {
    err.classList.remove('hidden');
  }
}

document.getElementById('logoutBtn').addEventListener('click', () => {
  document.getElementById('dashboard').classList.add('hidden');
  document.getElementById('loginPage').classList.remove('hidden');
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPass').value  = '';
});

// ═══════════════════════════════════════
// INIT
// ═══════════════════════════════════════
function initDashboard() {
  syncProfileUI();
  renderTimetable();
  renderExams();
  renderAssignments();
  renderAnalytics();
  renderAllTasks();
  renderMaterials();
  renderRewards();
  renderReportSummary();
  checkDueNotifications();
  setWelcomeDate();
  syncStatCounts();
  showSection('overview');
}

function syncProfileUI() {
  const full = getFullName();
  document.getElementById('topName').textContent = full;
  document.getElementById('topAvatar').textContent = state.profile.firstName[0]?.toUpperCase() || 'S';
  document.getElementById('welcomeName').textContent = `Good day, ${state.profile.firstName}! 👋`;
  document.getElementById('profileAvatar').textContent = state.profile.firstName[0]?.toUpperCase() || 'S';
  // Sync form fields
  document.getElementById('firstName').value     = state.profile.firstName;
  document.getElementById('lastName').value      = state.profile.lastName;
  document.getElementById('profileEmail').value  = state.profile.email;
  document.getElementById('profilePhone').value  = state.profile.phone;
  document.getElementById('studentId').value     = state.profile.studentId;
  document.getElementById('department').value    = state.profile.department;
  document.getElementById('attendanceInput').value = state.profile.attendance;
  document.getElementById('stat-attendance').textContent = state.profile.attendance + '%';
}

function syncStatCounts() {
  document.getElementById('stat-assignments').textContent =
    state.assignments.filter(a => a.status === 'submitted').length;
  const done = ['high','med','low'].reduce((s,p) => s + state.tasks[p].filter(t=>t.done).length, 0);
  document.getElementById('stat-tasks').textContent = done;
}

function setWelcomeDate() {
  const now = new Date();
  document.getElementById('welcomeDate').textContent =
    now.toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
}

// ═══════════════════════════════════════
// DARK MODE
// ═══════════════════════════════════════
document.getElementById('themeToggle').addEventListener('click', () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  document.getElementById('themeToggle').textContent =
    html.dataset.theme === 'dark' ? '◑ Light Mode' : '◑ Dark Mode';
});

// ═══════════════════════════════════════
// NAVIGATION
// ═══════════════════════════════════════
const sectionTitles = {
  overview:'Overview', profile:'Profile & Account', timetable:'Timetable',
  assignments:'Assignments', analytics:'Analytics', tasks:'Tasks',
  materials:'Study Materials', rewards:'Rewards',
  notifications:'Notifications', reports:'Reports'
};

function showSection(key) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const nav = document.querySelector(`.nav-item[data-section="${key}"]`);
  const sec = document.getElementById(`sec-${key}`);
  if (nav) nav.classList.add('active');
  if (sec) sec.classList.add('active');
  document.getElementById('pageTitle').textContent = sectionTitles[key] || key;
  document.getElementById('sidebar').classList.remove('open');
  if (key === 'overview')       refreshOverview();
  if (key === 'notifications')  resetNotifBadge();
  if (key === 'reports')        renderReportSummary();
}
window.showSection = showSection;

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => { e.preventDefault(); showSection(item.dataset.section); });
});
document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ═══════════════════════════════════════
// PROFILE — Personal Info
// ═══════════════════════════════════════
document.getElementById('saveProfile').addEventListener('click', () => {
  const fn  = document.getElementById('firstName').value.trim();
  const ln  = document.getElementById('lastName').value.trim();
  const att = parseInt(document.getElementById('attendanceInput').value);

  if (!fn) return showMsg('profileSaveMsg', '✗ First name cannot be empty.', true);

  // Save to state
  state.profile.firstName  = fn;
  state.profile.lastName   = ln;
  state.profile.email      = document.getElementById('profileEmail').value.trim();
  state.profile.phone      = document.getElementById('profilePhone').value.trim();
  state.profile.studentId  = document.getElementById('studentId').value.trim();
  state.profile.department = document.getElementById('department').value.trim();
  state.profile.year       = document.getElementById('yearOfStudy').value;
  if (!isNaN(att) && att >= 0 && att <= 100) state.profile.attendance = att;

  syncProfileUI();
  renderReportSummary(); // update reports with new name
  showMsg('profileSaveMsg', '✓ Profile saved!', false);
  addNotif('✓ Profile Updated', `Profile saved for ${getFullName()}.`, 'info');
  addPoints(10, 'Profile updated');
});

// Avatar upload
document.getElementById('avatarUpload').addEventListener('change', function() {
  const file = this.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const av = document.getElementById('profileAvatar');
    av.innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:50%" />`;
  };
  reader.readAsDataURL(file);
});

// Profile sub-tabs
document.querySelectorAll('.ptab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.ptab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.ptab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`ptab-${btn.dataset.ptab}`).classList.add('active');
  });
});

// ═══════════════════════════════════════
// PROFILE — Change Password
// ═══════════════════════════════════════
window.checkPwStrength = function(pw) {
  const wrap = document.getElementById('pwStrengthWrap');
  const fill = document.getElementById('pwStrengthFill');
  const label = document.getElementById('pwStrengthLabel');
  if (!pw) { wrap.style.display = 'none'; return; }
  wrap.style.display = 'flex';
  wrap.style.alignItems = 'center';
  wrap.style.gap = '8px';
  let score = 0;
  if (pw.length >= 6)  score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const levels = [
    { pct:20,  color:'#ef4444', text:'Very Weak'  },
    { pct:40,  color:'#f97316', text:'Weak'       },
    { pct:60,  color:'#f59e0b', text:'Fair'       },
    { pct:80,  color:'#22c55e', text:'Strong'     },
    { pct:100, color:'#10b981', text:'Very Strong'},
  ];
  const lvl = levels[Math.min(score, 4)];
  fill.style.width = lvl.pct + '%';
  fill.style.background = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color;
};

document.getElementById('changePwBtn').addEventListener('click', () => {
  const cur  = document.getElementById('currentPw').value;
  const nw   = document.getElementById('newPw').value;
  const conf = document.getElementById('confirmPw').value;
  const msg  = document.getElementById('pwMsg');

  if (cur !== state.currentPassword) {
    showMsg('pwMsg', '✗ Current password is incorrect.', true); return;
  }
  if (nw.length < 6) {
    showMsg('pwMsg', '✗ New password must be at least 6 characters.', true); return;
  }
  if (nw !== conf) {
    showMsg('pwMsg', '✗ New passwords do not match.', true); return;
  }
  state.currentPassword = nw;
  document.getElementById('currentPw').value = '';
  document.getElementById('newPw').value     = '';
  document.getElementById('confirmPw').value = '';
  document.getElementById('pwStrengthWrap').style.display = 'none';
  showMsg('pwMsg', '✓ Password updated successfully!', false);
  addNotif('🔒 Password Changed', 'Your password was updated.', 'info');
});

function showMsg(id, text, isError) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = isError ? 'pw-msg error' : 'pw-msg success';
  el.classList.remove('hidden');
  setTimeout(() => { el.classList.add('hidden'); }, 3000);
}

// ═══════════════════════════════════════
// TIMETABLE
// ═══════════════════════════════════════
let ttDayFilter = 'All';

document.getElementById('addTTRow').addEventListener('click', () => {
  const time    = document.getElementById('ttTime').value;
  const day     = document.getElementById('ttDay').value;
  const subject = document.getElementById('ttSubject').value.trim();
  const room    = document.getElementById('ttRoom').value.trim();
  const teacher = document.getElementById('ttTeacher').value.trim();
  if (!subject || !day) { alert('Please enter a subject and day.'); return; }
  state.timetable.push({ time, day, subject, room, teacher });
  renderTimetable();
  ['ttTime','ttDay','ttSubject','ttRoom','ttTeacher'].forEach(id => document.getElementById(id).value = '');
  addNotif('📅 Class Added', `${subject} on ${day} added to timetable.`, 'info');
});

document.querySelectorAll('.day-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.day-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    ttDayFilter = pill.dataset.day;
    renderTimetable();
  });
});

const dayOrder = ['Monday','Tuesday','Wednesday','Thursday','Friday'];

function renderTimetable() {
  const list = document.getElementById('ttList');
  let items = [...state.timetable].sort((a,b) => {
    const di = dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
    return di !== 0 ? di : (a.time||'').localeCompare(b.time||'');
  });
  if (ttDayFilter !== 'All') items = items.filter(e => e.day === ttDayFilter);
  if (!items.length) { list.innerHTML = '<div class="empty-state">No classes found.</div>'; return; }
  list.innerHTML = items.map((e) => {
    const origIdx = state.timetable.indexOf(e);
    return `<div class="tt-item">
      <div class="tt-day-badge">${e.day.slice(0,3)}</div>
      <div style="flex:1">
        <strong>${e.subject}</strong>
        <span>${e.time||''}${e.room?' · '+e.room:''}${e.teacher?' · '+e.teacher:''}</span>
      </div>
      <button class="del-btn" onclick="removeTT(${origIdx})">✕</button>
    </div>`;
  }).join('');
}

window.removeTT = function(i) {
  state.timetable.splice(i, 1);
  renderTimetable();
};

// Exams
document.getElementById('addExamRow').addEventListener('click', () => {
  const subject = document.getElementById('examSubject').value.trim();
  const date    = document.getElementById('examDate').value;
  const time    = document.getElementById('examTime').value;
  const venue   = document.getElementById('examVenue').value.trim();
  if (!subject) { alert('Enter a subject name.'); return; }
  state.exams.push({ subject, date, time, venue });
  renderExams();
  ['examSubject','examDate','examTime','examVenue'].forEach(id => document.getElementById(id).value='');
  addNotif('📝 Exam Added', `${subject} exam on ${formatDate(date)} added.`, 'warn');
  refreshOverview();
});

function renderExams() {
  const list = document.getElementById('examList');
  if (!state.exams.length) { list.innerHTML = '<div class="empty-state">No exams added yet.</div>'; return; }
  const today = todayStr();
  list.innerHTML = `<table class="data-table">
    <thead><tr><th>Subject</th><th>Date</th><th>Time</th><th>Venue</th><th>Days Left</th><th></th></tr></thead>
    <tbody>${state.exams.map((e,i) => {
      const daysLeft = e.date ? Math.ceil((new Date(e.date) - new Date(today)) / 86400000) : null;
      const badge = daysLeft === null ? '' :
        daysLeft < 0  ? `<span class="badge-pill late">Done</span>` :
        daysLeft === 0 ? `<span class="badge-pill pending">Today!</span>` :
        daysLeft <= 5  ? `<span class="badge-pill pending">${daysLeft}d</span>` :
                         `<span style="font-size:12px;color:var(--text3)">${daysLeft}d</span>`;
      return `<tr>
        <td><strong>${e.subject}</strong></td>
        <td>${e.date ? formatDate(e.date) : '—'}</td>
        <td>${e.time||'—'}</td>
        <td>${e.venue||'—'}</td>
        <td>${badge}</td>
        <td><button class="btn-sm danger" onclick="removeExam(${i})">Remove</button></td>
      </tr>`;
    }).join('')}
    </tbody></table>`;
}
window.removeExam = function(i) { state.exams.splice(i,1); renderExams(); refreshOverview(); };

// Tab switching (timetable)
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    card.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    card.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const target = card.querySelector(`#tab-${btn.dataset.tab}`);
    if (target) target.classList.add('active');
  });
});

// ═══════════════════════════════════════
// ASSIGNMENTS
// ═══════════════════════════════════════
document.getElementById('openSubmitModal').addEventListener('click', () => {
  document.getElementById('submitModal').classList.remove('hidden');
});
document.getElementById('closeModal').addEventListener('click', closeAssignModal);
document.getElementById('submitModal').addEventListener('click', e => {
  if (e.target === document.getElementById('submitModal')) closeAssignModal();
});
function closeAssignModal() {
  document.getElementById('submitModal').classList.add('hidden');
  document.getElementById('assignTitle').value   = '';
  document.getElementById('assignSubject').value = '';
  document.getElementById('assignDue').value     = '';
  document.getElementById('assignDesc').value    = '';
  document.getElementById('uploadStatus').textContent = '';
}

document.getElementById('fileInput').addEventListener('change', function() {
  document.getElementById('uploadStatus').textContent = this.files[0] ? `✓ ${this.files[0].name} ready` : '';
});

document.getElementById('submitAssign').addEventListener('click', () => {
  const title   = document.getElementById('assignTitle').value.trim();
  const subject = document.getElementById('assignSubject').value.trim();
  const due     = document.getElementById('assignDue').value;
  const desc    = document.getElementById('assignDesc').value.trim();
  if (!title) { alert('Please enter an assignment title.'); return; }

  const today  = todayStr();
  const status = (due && due < today) ? 'late' : 'pending';
  state.assignments.push({ title, subject, due, status, desc });
  renderAssignments();
  closeAssignModal();
  syncStatCounts();
  addNotif('📋 Assignment Added', `"${title}" added${due ? ' — due '+formatDate(due) : ''}.`, 'info');
  if (due && due <= new Date(new Date().setDate(new Date().getDate()+3)).toISOString().split('T')[0]) {
    addNotif('⚠️ Due Soon', `"${title}" is due on ${formatDate(due)}.`, 'warn');
  }
  refreshOverview();
});

// Filter
document.getElementById('assignFilter').addEventListener('change', renderAssignments);

function renderAssignments() {
  const list   = document.getElementById('assignList');
  const filter = document.getElementById('assignFilter').value;
  const today  = todayStr();

  // Auto-mark overdue
  state.assignments.forEach(a => {
    if (a.status === 'pending' && a.due && a.due < today) a.status = 'late';
  });

  let items = filter === 'all' ? state.assignments : state.assignments.filter(a => a.status === filter);
  if (!items.length) {
    list.innerHTML = `<div class="empty-state">No ${filter === 'all' ? '' : filter} assignments found.</div>`;
    return;
  }

  list.innerHTML = `<table class="data-table">
    <thead><tr><th>Title</th><th>Subject</th><th>Due Date</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>${items.map(a => {
      const i = state.assignments.indexOf(a);
      const isOverdue = a.status === 'late';
      const isSubmitted = a.status === 'submitted';
      return `<tr class="${isOverdue ? 'overdue-row' : ''}">
        <td>
          <strong>${a.title}</strong>
          ${a.desc ? `<p style="font-size:11px;color:var(--text3);margin-top:2px">${a.desc}</p>` : ''}
        </td>
        <td>${a.subject||'—'}</td>
        <td>${a.due ? formatDate(a.due) : '—'}${isOverdue ? ' <span class="overdue-tag">Overdue</span>':''}</td>
        <td><span class="badge-pill ${a.status}">${a.status.charAt(0).toUpperCase()+a.status.slice(1)}</span></td>
        <td style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          ${!isSubmitted
            ? `<button class="btn-sm submit-btn" onclick="submitAssignmentRow(${i})">✓ Submit</button>`
            : `<span class="submitted-check">✓ Done</span>`}
          <button class="btn-sm danger" onclick="removeAssign(${i})">✕ Remove</button>
        </td>
      </tr>`;
    }).join('')}
    </tbody></table>`;
}

window.submitAssignmentRow = function(i) {
  state.assignments[i].status = 'submitted';
  renderAssignments();
  syncStatCounts();
  addPoints(30, `Assignment submitted: "${state.assignments[i].title}"`);
  addNotif('📤 Submitted!', `"${state.assignments[i].title}" marked as submitted.`, 'info');
  const count = state.assignments.filter(a=>a.status==='submitted').length;
  if (count === 1) unlockBadge(0,'⭐','First Submit');
  if (count >= 3)  unlockBadge(2,'🏆','Top Scorer');
  refreshOverview();
};

window.removeAssign = function(i) {
  state.assignments.splice(i,1);
  renderAssignments();
  syncStatCounts();
  refreshOverview();
};

// ═══════════════════════════════════════
// ANALYTICS
// ═══════════════════════════════════════
const barColors = ['#3b82f6','#8b5cf6','#22c55e','#f59e0b','#ef4444','#06b6d4','#f97316'];

document.getElementById('addAnalRow').addEventListener('click', () => {
  const subj  = document.getElementById('analSubject').value.trim();
  const score = parseInt(document.getElementById('analScore').value);
  if (!subj || isNaN(score)) { alert('Enter subject name and score.'); return; }
  if (score < 0 || score > 100) { alert('Score must be 0–100.'); return; }
  state.subjects.push({ subj, score });
  renderAnalytics();
  document.getElementById('analSubject').value = '';
  document.getElementById('analScore').value   = '';
});

document.getElementById('clearSubjects').addEventListener('click', () => {
  if (!state.subjects.length) return;
  if (confirm('Clear all subjects?')) { state.subjects = []; renderAnalytics(); }
});

function renderAnalytics() {
  const chart = document.getElementById('barChart');
  if (!state.subjects.length) {
    chart.innerHTML = '<div class="empty-state">No subjects added yet.</div>';
    document.getElementById('weakAlert').innerHTML   = '<div class="empty-state">Add subjects to see alerts.</div>';
    document.getElementById('gradeOverview').innerHTML = '<div class="empty-state">No data.</div>';
    return;
  }

  chart.innerHTML = state.subjects.map((s,i) => `
    <div class="bar-row">
      <span class="bar-label">${s.subj}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${s.score}%;background:${barColors[i%barColors.length]}"></div>
      </div>
      <span class="bar-val">${s.score}%</span>
      <button class="del-btn" onclick="removeSubject(${i})">✕</button>
    </div>`).join('');

  // Weak subjects
  const weak = state.subjects.filter(s => s.score < 60);
  document.getElementById('weakAlert').innerHTML = weak.length
    ? weak.map(s => `<div class="weak-alert">
        <div class="alert-icon">⚠</div>
        <div><strong>${s.subj}</strong><p>Score ${s.score}% is below 60%. Needs attention.</p></div>
      </div>`).join('')
    : '<div class="empty-state" style="color:var(--green)">✓ All subjects above 60%!</div>';

  // Grade overview
  const avg = Math.round(state.subjects.reduce((a,s)=>a+s.score,0)/state.subjects.length);
  const grade = avg>=90?'A+':avg>=80?'A':avg>=70?'B':avg>=60?'C':'D';
  document.getElementById('gradeOverview').innerHTML = `
    <div class="grade-summary">
      <div class="grade-circle">${grade}</div>
      <div><strong>Average: ${avg}%</strong><p>${state.subjects.length} subjects tracked</p></div>
    </div>
    ${state.subjects.map(s => {
      const g = s.score>=90?'A+':s.score>=80?'A':s.score>=70?'B':s.score>=60?'C':'D';
      return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:13px">
        <span style="min-width:130px;color:var(--text2)">${s.subj}</span>
        <div style="flex:1;height:6px;background:var(--bg3);border-radius:4px;overflow:hidden">
          <div style="height:100%;width:${s.score}%;background:${barColors[state.subjects.indexOf(s)%barColors.length]};border-radius:4px"></div>
        </div>
        <span style="min-width:28px;text-align:right;font-size:11px;font-weight:600;color:var(--text2)">${g}</span>
      </div>`;
    }).join('')}`;

  // Unlock badge for top performer
  if (avg >= 80) unlockBadge(2,'🏆','Top Scorer');
}

window.removeSubject = function(i) { state.subjects.splice(i,1); renderAnalytics(); };

// ═══════════════════════════════════════
// TASKS
// ═══════════════════════════════════════
document.getElementById('addTaskBtn').addEventListener('click', () => {
  document.getElementById('addTaskForm').classList.toggle('hidden');
});
document.getElementById('cancelTask').addEventListener('click', () => {
  document.getElementById('addTaskForm').classList.add('hidden');
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDue').value   = '';
});

document.getElementById('saveTask').addEventListener('click', () => {
  const title = document.getElementById('taskTitle').value.trim();
  const prio  = document.getElementById('taskPriority').value;
  const due   = document.getElementById('taskDue').value;
  if (!title) { alert('Enter a task title.'); return; }
  state.tasks[prio].push({ title, due, done: false });
  renderTaskCol(prio);
  renderTaskSummary();
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDue').value   = '';
  document.getElementById('addTaskForm').classList.add('hidden');
  addNotif('✦ Task Added', `"${title}" added to ${prio} priority.`, 'info');
  if (due) {
    const soon = new Date(); soon.setDate(soon.getDate()+3);
    if (new Date(due) <= soon) addNotif('⏰ Task Due Soon', `"${title}" due on ${formatDate(due)}.`, 'warn');
  }
  refreshOverview();
});

document.getElementById('clearDoneTasks').addEventListener('click', () => {
  ['high','med','low'].forEach(p => {
    state.tasks[p] = state.tasks[p].filter(t => !t.done);
    renderTaskCol(p);
  });
  renderTaskSummary();
  syncStatCounts();
  refreshOverview();
});

function renderAllTasks() {
  ['high','med','low'].forEach(p => renderTaskCol(p));
  renderTaskSummary();
}

function renderTaskCol(prio) {
  const col = document.getElementById(`col-${prio}`);
  const items = state.tasks[prio];
  if (!items.length) { col.innerHTML = '<div class="empty-state sm">No tasks.</div>'; return; }
  col.innerHTML = items.map((t,i) => `
    <div class="task-item ${prio} ${t.done?'completed':''}">
      <input type="checkbox" ${t.done?'checked':''} onchange="toggleTask('${prio}',${i},this.checked)" />
      <span>
        ${t.title}
        ${t.due?`<small class="task-due">📅 ${formatDate(t.due)}</small>`:''}
      </span>
      <button class="del-btn" onclick="removeTask('${prio}',${i})">✕</button>
    </div>`).join('');
}

window.toggleTask = function(prio, i, checked) {
  state.tasks[prio][i].done = checked;
  renderTaskCol(prio);
  renderTaskSummary();
  syncStatCounts();
  if (checked) {
    addPoints(20, `Task done: "${state.tasks[prio][i].title}"`);
    addNotif('✦ Task Complete', `"${state.tasks[prio][i].title}" marked done.`, 'info');
    // Badge for 5 tasks done
    const totalDone = ['high','med','low'].reduce((s,p)=>s+state.tasks[p].filter(t=>t.done).length,0);
    if (totalDone >= 5) unlockBadge(3,'💪','Task Master');
  }
  refreshOverview();
};

window.removeTask = function(prio, i) {
  state.tasks[prio].splice(i,1);
  renderTaskCol(prio);
  renderTaskSummary();
  syncStatCounts();
  refreshOverview();
};

function renderTaskSummary() {
  const total = ['high','med','low'].reduce((s,p)=>s+state.tasks[p].length,0);
  const done  = ['high','med','low'].reduce((s,p)=>s+state.tasks[p].filter(t=>t.done).length,0);
  const el = document.getElementById('taskSummary');
  if (!total) { el.innerHTML=''; return; }
  el.innerHTML = `<div class="task-summary-bar">
    <span>${done}/${total} tasks done</span>
    <div class="ts-track"><div class="ts-fill" style="width:${Math.round(done/total*100)}%"></div></div>
    <span>${Math.round(done/total*100)}%</span>
  </div>`;
}

// ═══════════════════════════════════════
// STUDY MATERIALS
// ═══════════════════════════════════════
let matSubjectFilter = 'All';

function renderMaterials() {
  const grid = document.getElementById('materialsGrid');
  grid.innerHTML = '';
  state.materials.forEach(m => addMaterialCard(m.title, m.subject, m.type));
  renderMatFilter();
}

function renderMatFilter() {
  const subjects = ['All', ...new Set(state.materials.map(m => m.subject).filter(Boolean))];
  const el = document.getElementById('matFilter');
  el.innerHTML = subjects.map(s =>
    `<button class="day-pill ${matSubjectFilter===s?'active':''}" onclick="filterMaterials('${s}')">${s}</button>`
  ).join('');
}

window.filterMaterials = function(subj) {
  matSubjectFilter = subj;
  renderMatFilter();
  document.querySelectorAll('.material-card').forEach(card => {
    const show = subj === 'All' || card.dataset.subj === subj.toLowerCase();
    card.style.display = show ? '' : 'none';
  });
};

document.getElementById('addMaterial').addEventListener('click', () => {
  const title   = document.getElementById('matTitle').value.trim();
  const subject = document.getElementById('matSubject').value.trim();
  const type    = document.getElementById('matType').value;
  if (!title) { alert('Enter a material title.'); return; }
  state.materials.push({ title, subject, type });
  addMaterialCard(title, subject, type);
  renderMatFilter();
  document.getElementById('matTitle').value   = '';
  document.getElementById('matSubject').value = '';
  addNotif('📚 Material Added', `"${title}" added.`, 'info');
});

function addMaterialCard(title, subject, type) {
  const grid = document.getElementById('materialsGrid');
  const typeIcons = { PDF:'📄', VID:'🎬', DOC:'📝', LINK:'🔗' };
  const card = document.createElement('div');
  card.className = 'material-card';
  card.dataset.subj = (subject||'').toLowerCase();
  card.innerHTML = `
    <div class="mat-icon ${type}">${typeIcons[type]||type}</div>
    <div style="flex:1;min-width:0">
      <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${title}</strong>
      <p>${subject||'General'}</p>
    </div>
    <button class="btn-sm" title="Open">↗ Open</button>`;
  grid.appendChild(card);
  if (matSubjectFilter !== 'All' && (subject||'').toLowerCase() !== matSubjectFilter.toLowerCase()) {
    card.style.display = 'none';
  }
}

document.getElementById('materialSearch').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  document.querySelectorAll('.material-card').forEach(card => {
    const matches = card.textContent.toLowerCase().includes(q);
    const subjOk  = matSubjectFilter === 'All' || card.dataset.subj === matSubjectFilter.toLowerCase();
    card.style.display = (matches && subjOk) ? '' : 'none';
  });
});

// ═══════════════════════════════════════
// REWARDS
// ═══════════════════════════════════════
const levelThresholds = [0, 200, 500, 1000, 2000, 5000];
const levelNames = ['Beginner','Explorer','Scholar','Expert','Master','Legend'];

function renderRewards() {
  // Seed initial points from dummy state
  const seed = [
    { pts:30, reason:'Assignment submitted' },
    { pts:20, reason:'Task completed' },
    { pts:20, reason:'Task completed' },
  ];
  seed.forEach(h => _addPoints(h.pts, h.reason));
}

function addPoints(pts, reason) { _addPoints(pts, reason); }

function _addPoints(pts, reason) {
  state.points += pts;
  document.getElementById('stat-points').textContent = state.points.toLocaleString();

  const level = levelThresholds.findLastIndex(t => state.points >= t);
  const next  = levelThresholds[Math.min(level+1, levelThresholds.length-1)];
  const base  = levelThresholds[level];
  const pct   = level >= levelThresholds.length-1 ? 100
    : Math.min(((state.points - base) / (next - base)) * 100, 100);

  document.getElementById('levelNum').textContent   = level+1;
  document.getElementById('levelLabel').textContent = `Level ${level+1} — ${levelNames[level]}`;
  document.getElementById('levelSub').textContent   = level >= levelNames.length-1
    ? 'Max level reached! 🏆'
    : `${next - state.points} pts to Level ${level+2}`;
  document.getElementById('xpBar').style.width      = pct.toFixed(0)+'%';
  document.getElementById('xpLabel').textContent    = `${state.points} / ${next} XP`;

  const bd = document.getElementById('pointsBreakdown');
  const row = document.createElement('div');
  row.className = 'points-row';
  row.innerHTML = `<span>${reason}</span><span class="pts-gain">+${pts} pts</span>`;
  bd.prepend(row);

  // Auto-unlock legend badge at high level
  if (level >= 4) unlockBadge(5,'👑','Legend');
}

function unlockBadge(index, icon, label) {
  const badges = document.querySelectorAll('#badgesGrid .badge-item');
  if (badges[index] && badges[index].classList.contains('locked')) {
    badges[index].classList.remove('locked');
    badges[index].classList.add('earned');
    badges[index].querySelector('.badge-icon').textContent = icon;
    addNotif('🏅 Badge Unlocked!', `You earned the "${label}" badge! 🎉`, 'info');
  }
}

// ═══════════════════════════════════════
// NOTIFICATIONS
// ═══════════════════════════════════════
function addNotif(title, msg, type='info') {
  const list  = document.getElementById('notifList');
  const empty = list.querySelector('.empty-state');
  if (empty) empty.remove();

  const item = document.createElement('div');
  item.className = `notif-item unread notif-${type}`;
  const time = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
  item.innerHTML = `
    <div class="notif-dot"></div>
    <div class="notif-body">
      <strong>${title}</strong>
      <p>${msg}</p>
      <span class="notif-time">${time}</span>
    </div>
    <button class="notif-dismiss" onclick="this.closest('.notif-item').remove()">✕</button>`;
  list.prepend(item);

  state.notifCount++;
  const badge = document.getElementById('notifBadge');
  badge.classList.remove('hidden');
  badge.textContent = state.notifCount > 9 ? '9+' : state.notifCount;
}

function resetNotifBadge() {
  state.notifCount = 0;
  const badge = document.getElementById('notifBadge');
  badge.classList.add('hidden');
  badge.textContent = '0';
}

document.getElementById('markAllRead').addEventListener('click', () => {
  document.querySelectorAll('.notif-item').forEach(n => {
    n.classList.remove('unread');
    const dot = n.querySelector('.notif-dot');
    if (dot) dot.style.background = 'var(--bg3)';
  });
  resetNotifBadge();
});

document.getElementById('clearAllNotifs').addEventListener('click', () => {
  document.getElementById('notifList').innerHTML = '<div class="empty-state">No notifications.</div>';
  resetNotifBadge();
});

// ═══════════════════════════════════════
// DUE NOTIFICATIONS (on login)
// ═══════════════════════════════════════
function checkDueNotifications() {
  const today = new Date(); today.setHours(0,0,0,0);
  const soonDate = new Date(today); soonDate.setDate(soonDate.getDate()+3);

  state.assignments.forEach(a => {
    if (!a.due || a.status === 'submitted') return;
    const d = new Date(a.due);
    if (d < today)       addNotif('⚠️ Overdue', `"${a.title}" was due ${formatDate(a.due)}.`, 'danger');
    else if (d <= soonDate) addNotif('📅 Due Soon', `"${a.title}" due on ${formatDate(a.due)}.`, 'warn');
  });

  state.exams.forEach(e => {
    if (!e.date) return;
    const d = new Date(e.date);
    const days = Math.ceil((d - today) / 86400000);
    if (days >= 0 && days <= 7)
      addNotif('📝 Exam Approaching', `${e.subject} in ${days===0?'Today!':days+'d'} at ${e.venue}.`, 'warn');
  });

  ['high','med','low'].forEach(p => state.tasks[p].forEach(t => {
    if (!t.due || t.done) return;
    const d = new Date(t.due);
    if (d <= soonDate) addNotif('✦ Task Due Soon', `"${t.title}" due ${formatDate(t.due)}.`, 'warn');
  }));

  addNotif('👋 Welcome!', `Signed in as ${getFullName()}. Let's go!`, 'info');
}

// ═══════════════════════════════════════
// GLOBAL SEARCH
// ═══════════════════════════════════════
document.getElementById('globalSearch').addEventListener('keypress', e => {
  if (e.key !== 'Enter') return;
  const q = e.target.value.toLowerCase().trim();
  if (!q) return;
  const map = {
    overview:'overview', home:'overview',
    assign:'assignments', task:'tasks', note:'materials', material:'materials',
    analytics:'analytics', performance:'analytics', score:'analytics',
    profile:'profile', password:'profile', photo:'profile',
    timetable:'timetable', schedule:'timetable', exam:'timetable', class:'timetable',
    reward:'rewards', badge:'rewards', point:'rewards',
    notif:'notifications', alert:'notifications',
    report:'reports', download:'reports', export:'reports',
  };
  for (const [key, section] of Object.entries(map)) {
    if (q.includes(key)) { showSection(section); break; }
  }
  e.target.value = '';
});

// ═══════════════════════════════════════
// OVERVIEW REFRESH
// ═══════════════════════════════════════
function refreshOverview() {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const todayDay = days[new Date().getDay()];
  const todayClasses = state.timetable
    .filter(t => t.day === todayDay)
    .sort((a,b) => (a.time||'').localeCompare(b.time||''));

  const schedEl = document.getElementById('overviewSchedule');
  schedEl.innerHTML = todayClasses.length
    ? todayClasses.map(c => `
        <div class="ov-row">
          <div class="ov-time">${c.time||'—'}</div>
          <div><strong>${c.subject}</strong><span class="ov-sub">${c.room||''}</span></div>
        </div>`).join('')
    : '<div class="empty-state">No classes today — enjoy the break! 🎉</div>';

  // Pending tasks
  const pending = [];
  ['high','med','low'].forEach(p => state.tasks[p].filter(t=>!t.done).forEach(t=>pending.push({...t,prio:p})));
  const tasksEl = document.getElementById('overviewTasks');
  tasksEl.innerHTML = pending.length
    ? pending.slice(0,5).map(t => `
        <div class="ov-row">
          <span class="prio-dot ${t.prio}"></span>
          <span style="flex:1">${t.title}</span>
          ${t.due?`<span class="ov-sub">${formatDate(t.due)}</span>`:''}
        </div>`).join('')
    : '<div class="empty-state" style="color:var(--green)">✓ All tasks done!</div>';

  // Upcoming deadlines (assignments)
  const nowStr = todayStr();
  const upcoming = state.assignments
    .filter(a => a.due && a.due >= nowStr && a.status !== 'submitted')
    .sort((a,b) => a.due.localeCompare(b.due));
  const deadEl = document.getElementById('overviewDeadlines');
  deadEl.innerHTML = upcoming.length
    ? upcoming.slice(0,4).map(a => `
        <div class="ov-row">
          <div style="flex:1"><strong>${a.title}</strong><span class="ov-sub">${a.subject||''}</span></div>
          <span class="deadline-date">${formatDate(a.due)}</span>
        </div>`).join('')
    : '<div class="empty-state">No pending deadlines. 🎉</div>';

  // Upcoming exams
  const upExams = state.exams
    .filter(e => e.date && e.date >= nowStr)
    .sort((a,b) => a.date.localeCompare(b.date));
  const examEl = document.getElementById('overviewExams');
  examEl.innerHTML = upExams.length
    ? upExams.slice(0,4).map(e => `
        <div class="ov-row">
          <div style="flex:1"><strong>${e.subject}</strong><span class="ov-sub">${e.venue||''}</span></div>
          <span class="deadline-date">${formatDate(e.date)}</span>
        </div>`).join('')
    : '<div class="empty-state">No upcoming exams.</div>';
}

// ═══════════════════════════════════════
// REPORTS — always read from state
// ═══════════════════════════════════════
function renderReportSummary() {
  const el = document.getElementById('reportLiveSummary');
  const avg = state.subjects.length
    ? Math.round(state.subjects.reduce((s,x)=>s+x.score,0)/state.subjects.length) : 0;
  const submitted = state.assignments.filter(a=>a.status==='submitted').length;
  const pending   = state.assignments.filter(a=>a.status==='pending').length;
  const late      = state.assignments.filter(a=>a.status==='late').length;
  const tasksDone = ['high','med','low'].reduce((s,p)=>s+state.tasks[p].filter(t=>t.done).length,0);
  const tasksTotal= ['high','med','low'].reduce((s,p)=>s+state.tasks[p].length,0);

  el.innerHTML = `
    <div class="summary-item"><span>Student</span><strong>${getFullName()}</strong></div>
    <div class="summary-item"><span>ID</span><strong>${state.profile.studentId}</strong></div>
    <div class="summary-item"><span>Department</span><strong>${state.profile.department}</strong></div>
    <div class="summary-item"><span>Attendance</span><strong>${state.profile.attendance}%</strong></div>
    <div class="summary-item"><span>Avg Score</span><strong>${avg}%</strong></div>
    <div class="summary-item"><span>Assignments Submitted</span><strong>${submitted}</strong></div>
    <div class="summary-item"><span>Pending / Late</span><strong>${pending} / ${late}</strong></div>
    <div class="summary-item"><span>Tasks</span><strong>${tasksDone}/${tasksTotal} done</strong></div>
    <div class="summary-item"><span>Points</span><strong>${state.points}</strong></div>`;
}

function generateCSV(filename, headers, rows) {
  const csv = [headers.join(','), ...rows.map(r=>r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(','))].join('\n');
  const blob = new Blob([csv], { type:'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = filename; link.click();
  URL.revokeObjectURL(url);
}

function generateTXT(filename, lines) {
  const blob = new Blob([lines.join('\n')], { type:'text/plain;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = filename; link.click();
  URL.revokeObjectURL(url);
}

document.getElementById('exportReport').addEventListener('click', () => {
  // Always use CURRENT state.profile — fixes the name bug
  const p = state.profile;
  const avg = state.subjects.length
    ? Math.round(state.subjects.reduce((s,x)=>s+x.score,0)/state.subjects.length) : 0;
  const lines = [
    '============================================',
    '        EDUSPHERE — FULL REPORT CARD        ',
    '============================================',
    `Student    : ${getFullName()}`,
    `Student ID : ${p.studentId}`,
    `Email      : ${p.email}`,
    `Department : ${p.department}`,
    `Year       : ${p.year}`,
    `Attendance : ${p.attendance}%`,
    `Points     : ${state.points}`,
    '',
    '--- SUBJECT PERFORMANCE ---',
    ...state.subjects.map(s => {
      const g = s.score>=90?'A+':s.score>=80?'A':s.score>=70?'B':s.score>=60?'C':'D';
      return `${s.subj.padEnd(25)} ${String(s.score+'%').padEnd(6)} Grade: ${g}`;
    }),
    `${'AVERAGE'.padEnd(25)} ${avg}%`,
    '',
    '--- ASSIGNMENTS ---',
    'Title                               Subject              Due         Status',
    ...state.assignments.map(a =>
      `${a.title.slice(0,36).padEnd(36)} ${(a.subject||'—').slice(0,20).padEnd(20)} ${(a.due||'N/A').padEnd(11)} ${a.status.toUpperCase()}`
    ),
    '',
    '--- TASKS ---',
    ...['high','med','low'].flatMap(p => state.tasks[p].map(t =>
      `[${t.done?'✓':' '}] ${t.title.padEnd(40)} Priority: ${p.toUpperCase()}`
    )),
    '',
    `Generated : ${new Date().toLocaleString()}`,
    '============================================',
  ];
  generateTXT(`EduSphere_ReportCard_${getFullName().replace(' ','_')}.txt`, lines);
});

document.getElementById('exportAttendance').addEventListener('click', () => {
  generateCSV(`EduSphere_Attendance_${getFullName().replace(' ','_')}.csv`,
    ['Student', 'Subject', 'Score/Attendance %'],
    state.subjects.map(s => [getFullName(), s.subj, s.score+'%'])
  );
});

document.getElementById('exportAssignments').addEventListener('click', () => {
  generateCSV(`EduSphere_Assignments_${getFullName().replace(' ','_')}.csv`,
    ['Student', 'Title', 'Subject', 'Due Date', 'Status'],
    state.assignments.map(a => [getFullName(), a.title, a.subject||'N/A', a.due?formatDate(a.due):'N/A', a.status])
  );
});

document.getElementById('exportAnalytics').addEventListener('click', () => {
  const avg = state.subjects.length
    ? Math.round(state.subjects.reduce((s,x)=>s+x.score,0)/state.subjects.length) : 0;
  generateCSV(`EduSphere_Analytics_${getFullName().replace(' ','_')}.csv`,
    ['Student', 'Subject', 'Score', 'Grade', 'Status'],
    [
      ...state.subjects.map(s => {
        const g = s.score>=90?'A+':s.score>=80?'A':s.score>=70?'B':s.score>=60?'C':'D';
        return [getFullName(), s.subj, s.score+'%', g, s.score<60?'Needs Attention':'Good'];
      }),
      [getFullName(), 'AVERAGE', avg+'%', '', '']
    ]
  );
});

document.getElementById('exportTasks').addEventListener('click', () => {
  const rows = ['high','med','low'].flatMap(p =>
    state.tasks[p].map(t => [getFullName(), t.title, p.toUpperCase(), t.due?formatDate(t.due):'—', t.done?'Done':'Pending'])
  );
  generateCSV(`EduSphere_Tasks_${getFullName().replace(' ','_')}.csv`,
    ['Student', 'Task', 'Priority', 'Due Date', 'Status'], rows
  );
});

// ═══════════════════════════════════════
// START
// ═══════════════════════════════════════
showSection('overview');
