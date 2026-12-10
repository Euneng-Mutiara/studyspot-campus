const params = new URLSearchParams(location.search);
const id = params.get("id");
const spot = studySpots.find(s => s.id === id);
const root = document.getElementById("detail-content");
if (!spot) { root.innerHTML = '<h1>Tempat tidak ditemukan</h1><p>Silakan kembali ke <a href="map.html">halaman Map</a>.</p>'; }
else {
    root.innerHTML = `<p><a href="index.html">Home</a> / <a href="map.html">Map</a> /
     ${spot.name}</p><h1>
     ${spot.name}</h1><p class="lead">
     ${spot.type} · 
     ${spot.mood}</p><div class="detail-grid"><div><div class="detail-photo">
     ${spot.photo ? `<img src="${spot.photo}" alt="${spot.name}">` : "Foto lokasi akan ditampilkan di sini"}</div><h2>Deskripsi</h2><p>${spot.description}</p><div class="tag-row">${spot.facilities.map(f => `<span>${f}</span>`).join("")}</div></div><aside class="detail-info"><h2>Tentang Tempat</h2><p>Informasi dan gambaran tempat belajar.</p><hr><b>Kategori</b><p>${spot.category} / ${spot.type}</p><b>Suasana</b><p>${spot.mood}</p><b>Fasilitas</b><p>${spot.facilities.join(" · ")}</p><a class="button-link" href="map.html">Lihat Lokasi di Map →</a></aside></div>`;
}
