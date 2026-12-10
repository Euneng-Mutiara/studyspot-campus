const map = L.map("map").setView([-5.20, 119.49], 16); // Pusat tampilan awal perkiraan area Samata; sesuaikan setelah survei.
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    })
    .addTo(map);
const markerLayer = L.
    layerGroup().
    addTo(map);
let activeFilter = "Semua";
let query = "";
const cards = document.
    getElementById("map-cards"),
    count = document.
        getElementById("spot-count");
function render() {
    const visible = studySpots.
        filter(s => (activeFilter === "Semua" || s.category === activeFilter) && (`
    ${s.name} 
    ${s.type} 
    ${s.mood} 
    ${s.facilities.join(" ")}`
            .toLowerCase()
            .includes(query)));
    count.textContent = `Study Spots (${visible.length})`;
    cards.innerHTML = visible.map(s => `<a class="mini-card" href="detail.html?id=${s.id}"><div class="mini-photo">
    ${s.photo ? `<img src="
        ${s.photo}" alt="
        ${s.name}">` : "Foto lokasi belum ditambahkan"}</div><b>
        ${s.name}</b><small>
        ${s.type} · 
        ${s.mood}</small></a>`)
        .join("") || "<p>Tempat tidak ditemukan.</p>";
    markerLayer.clearLayers();
    visible.forEach(s => {
        if (Number.isFinite(s.lat) && Number.isFinite(s.lng)) { L.marker([s.lat, s.lng]).addTo(markerLayer).bindPopup(`<b>${s.name}</b><br><a href="detail.html?id=${s.id}">Lihat detail</a>`); }
    });
    // Otomatis arahkan peta ke marker yang tersedia
const markers = markerLayer.getLayers();

if (markers.length === 1) {
    map.setView(markers[0].getLatLng(), 17);
} else if (markers.length > 1) {
    map.fitBounds(markerLayer.getBounds(), {
        padding: [30, 30]
    });
}
}
document.
    querySelectorAll(".filter").
    forEach(btn => btn.
        addEventListener("click", () => {
            document.
                querySelectorAll(".filter").
            forEach(b => b.classList.
                remove("active")); btn.classList.
                    add("active"); activeFilter = btn.dataset.filter;
            render();
        }));
document.
    getElementById("map-search").
    addEventListener("submit", e => {
        e.
            preventDefault(); query = document.
                getElementById("search-input").value.
                trim().
                toLowerCase();
        render();
    });
const params = new URLSearchParams(location.search);
const initial = params.get("q");
if (initial) { document.getElementById("search-input").value = initial; query = initial.toLowerCase(); }
render();
