const page = document.body.dataset.page;
const nav = document.querySelector('header');
nav.innerHTML = `<nav><a class="brand" href="/home.html">✚ HealthDesk</a><a href="/home.html">Home</a><a href="/appointments.html">My Appointments</a><a href="/login.html">Log In</a><a href="/signup.html">Sign Up</a></nav>`;
const main = document.querySelector('main');
const pages = {
  home: `<section class="hero"><div><span class="eyebrow">SCHOOL CLINIC</span><h1>Welcome to<br>HealthDesk</h1><p>Book a visit and keep track of your school clinic appointments in one place.</p></div><img src="/icon-192.png" alt="HealthDesk icon"></section><section class="grid"><article class="card">📅<h2>Book Appointment</h2><p>Schedule a clinic visit.</p><a class="button" href="/appointment.html">Book Appointment</a></article><article class="card">📋<h2>My Appointments</h2><p>View your clinic appointments.</p><a class="button" href="/appointments.html">View Appointments</a></article><article class="card">📁<h2>Medical Records</h2><p>View clinic records when connected.</p><a class="button" href="/records.html">View Records</a></article></section><button id="install" hidden>Install HealthDesk</button><p id="install-help" class="notice"></p>`,
  appointment: `<section class="panel"><h1>Book Appointment</h1><p class="notice">Local demo only. Bookings stay in this browser tab and are not sent to a clinic.</p><form id="booking"><label for="date">Visit date</label><input id="date" type="date" required><label for="time">Time</label><select id="time"><option>09:00</option><option>10:00</option><option>11:00</option><option>13:00</option><option>14:00</option></select><p><button>Save demo appointment</button></p></form><p id="message" role="status"></p></section>`,
  appointments: `<section class="panel"><h1>My Appointments</h1><p class="notice">Appointments saved in this browser tab.</p><ul id="appointments"></ul><a class="button" href="/appointment.html">Book Appointment</a></section>`,
  records: `<section class="panel"><h1>Medical Records</h1><p>Records are unavailable in this starter. Connect your clinic's authorized records service before using this page.</p></section>`,
  login: `<section class="panel"><h1>Sign In</h1><p>Connect your account service to enable sign-in.</p><a href="/signup.html">Sign Up</a></section>`,
  signup: `<section class="panel"><h1>Sign Up</h1><p>Connect your account service to enable registration.</p><a href="/login.html">Sign In</a></section>`,
  admin: `<section class="panel"><h1>Clinic Administration</h1><p>Connect your clinic administration service to enable this page.</p></section>`
};
main.innerHTML = pages[page] || pages.home;
const read = () => JSON.parse(sessionStorage.getItem('healthdesk-demo-bookings') || '[]');
const save = items => sessionStorage.setItem('healthdesk-demo-bookings', JSON.stringify(items));
if (page === 'appointment') {
  const date = document.querySelector('#date');
  const now = new Date();
  date.min = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
  date.value = date.min;
  document.querySelector('#booking').addEventListener('submit', e => {
    e.preventDefault();
    const time = document.querySelector('#time').value;
    const items = read();
    const message = document.querySelector('#message');
    if (items.some(x => x.date === date.value && x.time === time)) { message.textContent = 'This demo slot is already saved.'; return; }
    items.push({date:date.value,time}); save(items); message.textContent = 'Demo appointment saved. View it under My Appointments.';
  });
}
if (page === 'appointments') {
  const list = document.querySelector('#appointments');
  function render() {
    list.replaceChildren();
    const items = read();
    if (!items.length) { const li = document.createElement('li'); li.textContent = 'No appointments saved yet.'; list.append(li); }
    items.forEach((item,index) => {
      const li = document.createElement('li'); li.append(`${item.date} at ${item.time} `);
      const button = document.createElement('button'); button.textContent = 'Cancel';
      button.onclick = () => { const current = read(); current.splice(index,1); save(current); render(); };
      li.append(button); list.append(li);
    });
  }
  render();
}
let installPrompt;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); installPrompt = e;
  const button = document.querySelector('#install');
  if (button) { button.hidden = false; button.onclick = async () => { await installPrompt.prompt(); installPrompt = null; button.hidden = true; }; }
});
if (page === 'home') document.querySelector('#install-help').textContent = 'You can also install using your browser menu or Safari’s Add to Home Screen.';
