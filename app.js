const map = L.map('map').setView([42.8746, 74.5698], 12);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const tx = k => (window.i18n ? window.i18n.t(k) : k);

/* ---------- Toast ---------- */
let toastTimer;
function showToast(text) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3400);
}

/* ---------- Routes ---------- */
const listEl = document.getElementById('routes');
const searchEl = document.getElementById('search');
const items = [];

// Parlayan çizgi/nokta: Leaflet katmanı haritaya eklenince rengine göre glow uygula
function glowOnAdd(layer, color, px) {
  layer.on('add', () => {
    const el = layer.getElement && layer.getElement();
    if (el) el.style.filter = 'drop-shadow(0 0 ' + px + 'px ' + color + ')';
  });
}

fetch('routes.json')
  .then(r => r.json())
  .then(data => {
    const stops = Object.fromEntries(data.stops.map(s => [s.id, s]));
    data.routes.forEach(route => {
      const pts = route.stops.map(id => [stops[id].lat, stops[id].lng]);
      const group = L.layerGroup();
      const poly = L.polyline(pts, { color: route.color, weight: 5, opacity: 0.9 });
      glowOnAdd(poly, route.color, 5);
      poly.addTo(group);
      route.stops.forEach(id => {
        const s = stops[id];
        const marker = L.circleMarker([s.lat, s.lng], { radius: 6, color: route.color, fillColor: '#fff', fillOpacity: 1, weight: 3 })
          .bindPopup(document.createTextNode(s.name).textContent);
        glowOnAdd(marker, route.color, 4);
        marker.addTo(group);
      });
      group.addTo(map);

      const li = document.createElement('li');
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = route.color;
      dot.style.boxShadow = '0 0 0 4px rgba(255, 255, 255, .6), 0 0 12px 3px ' + route.color;
      const name = document.createElement('span');
      name.className = 'name';
      name.textContent = route.number + ' — ' + route.name;
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = true;
      cb.addEventListener('click', e => e.stopPropagation());
      cb.addEventListener('change', () => {
        cb.checked ? group.addTo(map) : map.removeLayer(group);
      });
      li.addEventListener('click', () => {
        if (!cb.checked) { cb.checked = true; group.addTo(map); }
        map.fitBounds(L.latLngBounds(pts), { padding: [40, 40] });
      });
      li.append(dot, name, cb);
      listEl.appendChild(li);

      const searchText = (route.number + ' ' + route.name + ' ' + route.stops.map(id => stops[id].name).join(' ')).toLowerCase();
      items.push({ li, searchText });
    });
  })
  .catch(() => {
    listEl.textContent = tx('routes_err');
  });

searchEl.addEventListener('input', () => {
  const q = searchEl.value.trim().toLowerCase();
  items.forEach(({ li, searchText }) => {
    li.style.display = searchText.includes(q) ? '' : 'none';
  });
});

/* ---------- Location ---------- */
let me, meAcc;
const locateBtn = document.getElementById('locate');

function locateMe(opts) {
  opts = opts || {};
  if (!navigator.geolocation) {
    if (!opts.silent) showToast(tx('geo_unsupported'));
    return;
  }
  locateBtn.classList.add('locating');
  navigator.geolocation.getCurrentPosition(pos => {
    locateBtn.classList.remove('locating');
    const ll = [pos.coords.latitude, pos.coords.longitude];
    if (me) map.removeLayer(me);
    if (meAcc) map.removeLayer(meAcc);
    meAcc = L.circle(ll, { radius: pos.coords.accuracy, color: '#1b6ef3', weight: 1, fillColor: '#1b6ef3', fillOpacity: 0.1, interactive: false }).addTo(map);
    me = L.marker(ll, {
      icon: L.divIcon({ className: 'me-marker', html: '<span class="me-pulse"></span><span class="me-dot"></span>', iconSize: [22, 22], iconAnchor: [11, 11] }),
      interactive: false,
      keyboard: false
    }).addTo(map);
    if (!opts.noMove) {
      if (pos.coords.accuracy > 1500) map.fitBounds(meAcc.getBounds());
      else map.setView(ll, 15);
    }
    if (opts.toast) showToast(tx('geo_found'));
  }, err => {
    locateBtn.classList.remove('locating');
    if (opts.silent) return;
    const code = err && err.code;
    showToast(tx(code === 1 ? 'geo_denied' : code === 3 ? 'geo_timeout' : 'geo_unavail'));
  }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 30000 });
}

locateBtn.addEventListener('click', () => locateMe());

// Profildeki "Геолокация" anahtarı: açılınca konum izni iste ve konumu göster
const geoToggle = document.querySelector('input[data-pref="geo"]');
if (geoToggle) {
  geoToggle.addEventListener('change', () => {
    if (geoToggle.checked) locateMe({ noMove: true, toast: true });
  });
}

// Anahtar açıksa ve izin zaten verilmişse, açılışta sessizce konumu bul
try {
  if (localStorage.getItem('nomiv_geo') === '1' && navigator.permissions && navigator.permissions.query) {
    navigator.permissions.query({ name: 'geolocation' }).then(p => {
      if (p.state === 'granted') locateMe({ silent: true });
    }).catch(() => {});
  }
} catch (e) {}

/* ---------- Bottom navigation ---------- */
const nav = document.getElementById('bottom-nav');
const lamp = document.getElementById('lamp');
const tabs = Array.from(nav.querySelectorAll('.tab'));
let currentView = 'map';

function moveLamp() {
  const active = tabs.find(t => t.classList.contains('active') && !t.classList.contains('center'));
  if (!active) {
    lamp.style.opacity = '0';
    return;
  }
  lamp.style.width = active.offsetWidth + 'px';
  lamp.style.transform = 'translateX(' + active.offsetLeft + 'px)';
  lamp.style.opacity = '1';
}

function showView(name) {
  currentView = name;
  document.querySelectorAll('.view').forEach(v => {
    v.classList.toggle('active', v.id === 'view-' + name);
  });
  tabs.forEach(t => {
    const on = t.dataset.view === name;
    t.classList.toggle('active', on);
    if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
  });
  moveLamp();
  if (name === 'map') setTimeout(() => map.invalidateSize(), 0);
}

tabs.forEach(t => t.addEventListener('click', () => showView(t.dataset.view)));
window.addEventListener('resize', moveLamp);
document.addEventListener('langchange', () => setTimeout(moveLamp, 0));
showView(currentView);
