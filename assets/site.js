document.documentElement.classList.add('js');

var nav = document.querySelector('.nav');
function navState() { nav.classList.toggle('scrolled', window.scrollY > 24); }
window.addEventListener('scroll', navState, { passive: true });
navState();

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var reveals = document.querySelectorAll('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  reveals.forEach(function (el) { io.observe(el); });
} else {
  reveals.forEach(function (el) { el.classList.add('in'); });
}

document.querySelectorAll('.video .facade').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var frame = btn.closest('.frame');
    var id = frame.getAttribute('data-yt');
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    iframe.title = btn.getAttribute('aria-label') || 'BrassRoots Movement video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    frame.replaceChildren(iframe);
  });
});

/*
  Upcoming shows: fill these two constants to go live (used by every page).
  1. CAL_ID: the public Google Calendar ID on brassrootsmvt@gmail.com
     (Calendar settings -> Integrate calendar -> Calendar ID)
  2. API_KEY: a Google Cloud API key with Calendar API enabled,
     restricted to this site's domain.
  Until both are set, the static "follow us" row stays.
*/
var CAL_ID = '';
var API_KEY = '';

function fmtDate(d) {
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return { mon: months[d.getMonth()], day: String(d.getDate()), wkd: d.toLocaleDateString(undefined, { weekday: 'short' }) };
}
function fmtTime(d) {
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }).toLowerCase().replace(' ', '');
}
function loadShows() {
  if (!CAL_ID || !API_KEY) return;
  var url = 'https://www.googleapis.com/calendar/v3/calendars/' + encodeURIComponent(CAL_ID) +
    '/events?key=' + API_KEY + '&timeMin=' + new Date().toISOString() +
    '&singleEvents=true&orderBy=startTime&maxResults=6&fields=items(summary,location,start,htmlLink)';
  fetch(url).then(function (r) { return r.json(); }).then(function (data) {
    if (!data.items || !data.items.length) return;
    var board = document.getElementById('board');
    if (!board) return;
    board.replaceChildren();
    data.items.forEach(function (ev) {
      var start = new Date(ev.start.dateTime || ev.start.date + 'T12:00:00');
      var d = fmtDate(start);
      var row = document.createElement('a');
      row.className = 'board-row in reveal';
      row.href = ev.htmlLink; row.target = '_blank'; row.rel = 'noopener';
      var when = ev.start.dateTime ? d.wkd + ' · ' + fmtTime(start) : 'All day';
      var loc = ev.location ? ' · ' + ev.location.split(',')[0] : '';
      var dateEl = document.createElement('div');
      dateEl.className = 'board-date';
      dateEl.textContent = d.mon + ' ' + d.day;
      var small = document.createElement('small');
      small.textContent = when;
      dateEl.appendChild(small);
      var body = document.createElement('div');
      var titleEl = document.createElement('div');
      titleEl.className = 'board-title';
      titleEl.textContent = ev.summary || 'BrassRoots Movement live';
      var metaEl = document.createElement('p');
      metaEl.className = 'board-meta';
      metaEl.textContent = (when + loc).replace(/^ · /, '');
      body.appendChild(titleEl);
      body.appendChild(metaEl);
      row.appendChild(dateEl);
      row.appendChild(body);
      board.appendChild(row);
    });
  }).catch(function () { /* keep the static row on any failure */ });
}
loadShows();
