
// Membuat peta
const map = L.map("map").setView([-5.20, 119.49], 16);

// Menampilkan peta OpenStreetMap
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Tempat untuk menyimpan marker
const markerLayer = L.layerGroup().addTo(map);

// Mengambil elemen HTML
const cards = document.getElementById("map-cards");
const count = document.getElementById("spot-count");
const searchInput = document.getElementById("search-input");
const searchForm = document.getElementById("map-search");

// Membaca parameter URL
const params = new URLSearchParams(window.location.search);
const targetId = params.get("spot");
const initialQuery = params.get("q");

// Membaca pencarian terakhir
const savedState = JSON.parse(
    sessionStorage.getItem("spotuin-map-state") || "{}"
);

// Jika datang dari tombol Lihat Lokasi, tampilkan semua lokasi
let activeFilter = targetId
    ? "Semua"
    : (savedState.activeFilter || "Semua");

let query = targetId
    ? ""
    : (initialQuery || savedState.query || "");

searchInput.value = query;

// Mengatur tombol filter aktif
function updateFilterButtons() {
    document.querySelectorAll(".filter").forEach(btn => {
        btn.classList.toggle(
            "active",
            btn.dataset.filter === activeFilter
        );
    });
}

// Menyimpan kondisi pencarian
function saveState() {
    sessionStorage.setItem(
        "spotuin-map-state",
        JSON.stringify({
            activeFilter: activeFilter,
            query: query
        })
    );
}

// Menampilkan daftar lokasi dan marker
function render() {

    const visible = studySpots.filter(spot => {

        const categories = Array.isArray(spot.category)
            ? spot.category
            : [spot.category];

        const matchCategory =
            activeFilter === "Semua" ||
            categories.includes(activeFilter);

        const searchableText = `
            ${spot.name}
            ${categories.join(" ")}
            ${spot.type}
            ${spot.mood}
            ${spot.facilities.join(" ")}
        `.toLowerCase();

        const matchSearch = searchableText.includes(query);

        return matchCategory && matchSearch;
    });

    // Menampilkan jumlah lokasi
    count.textContent = `Study Spots (${visible.length})`;

    // Membuat kartu lokasi
    cards.innerHTML = visible.map(spot => `
        <a class="mini-card"
           href="detail.html?id=${encodeURIComponent(spot.id)}">

            <div class="mini-photo">
                ${
                    spot.photo
                    ? `<img src="${spot.photo}" alt="${spot.name}">`
                    : "Foto lokasi belum ditambahkan"
                }
            </div>

            <b>${spot.name}</b>
            <small>${spot.type} · ${spot.mood}</small>
        </a>
    `).join("") || "<p>Tempat tidak ditemukan.</p>";

    // Menghapus marker sebelumnya
    markerLayer.clearLayers();

    // Menyimpan marker berdasarkan ID lokasi
    const markerById = {};

    visible.forEach(spot => {

        if (Number.isFinite(spot.lat) && Number.isFinite(spot.lng)) {

            const marker = L.marker([spot.lat, spot.lng])
                .addTo(markerLayer)
                .bindPopup(`
                    <b>${spot.name}</b><br>
                    <a href="detail.html?id=${encodeURIComponent(spot.id)}">
                        Lihat detail
                    </a>
                `);

            markerById[spot.id] = marker;
        }
    });

    // Jika datang dari tombol Lihat Lokasi di Map
    if (targetId) {

        const selectedSpot = studySpots.find(
            spot => spot.id === targetId
        );

        const selectedMarker = markerById[targetId];

        if (selectedSpot && selectedMarker) {

            map.setView(
                [selectedSpot.lat, selectedSpot.lng],
                18
            );

            selectedMarker.openPopup();

        } else {
            map.setView([-5.20, 119.49], 16);
        }

    } else {

        // Mengatur posisi berdasarkan marker yang tersedia
        const markers = markerLayer.getLayers();

        if (markers.length === 1) {

            map.setView(markers[0].getLatLng(), 17);

        } else if (markers.length > 1) {

            map.fitBounds(markerLayer.getBounds(), {
                padding: [30, 30],
                maxZoom: 17
            });
        }
    }

    saveState();
    updateFilterButtons();

    // Memastikan ukuran peta terbaca dengan benar
    setTimeout(() => map.invalidateSize(), 100);
}

// Mengatur filter kategori
document.querySelectorAll(".filter").forEach(btn => {

    btn.addEventListener("click", () => {

        activeFilter = btn.dataset.filter;
        render();
    });
});

// Mengatur pencarian
searchForm.addEventListener("submit", event => {

    event.preventDefault();

    query = searchInput.value.trim().toLowerCase();

    render();
});

// Menampilkan peta pertama kali
render();
