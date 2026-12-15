
// Mengambil ID lokasi dari URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Mencari lokasi berdasarkan ID
const spot = studySpots.find(s => s.id === id);

// Mengambil area konten
const root = document.getElementById("detail-content");

// Mengambil daftar favorit
function getFavorites() {
    return JSON.parse(localStorage.getItem("spotuin-favorites") || "[]");
}

// Menyimpan daftar favorit
function saveFavorites(favorites) {
    localStorage.setItem(
        "spotuin-favorites",
        JSON.stringify(favorites)
    );
}

// Jika tempat tidak ditemukan
if (!spot) {

    root.innerHTML = `
        <h1>Tempat tidak ditemukan</h1>
        <p>Silakan kembali ke <a href="map.html">halaman Map</a>.</p>
    `;

} else {

    // Mendukung kategori tunggal maupun ganda
    const categories = Array.isArray(spot.category)
        ? spot.category
        : [spot.category];

    const categoryText = categories.join(" / ");

    // Membuat URL menuju marker lokasi
    const mapUrl = `map.html?spot=${encodeURIComponent(spot.id)}`;

    // Memeriksa apakah lokasi sudah difavoritkan
    const favorites = getFavorites();
    const isFavorite = favorites.includes(spot.id);

    // Menampilkan detail lokasi
    root.innerHTML = `
        <p>
            <a href="index.html">Home</a> /
            <a href="map.html">Map</a> /
            ${spot.name}
        </p>

        <h1>${spot.name}</h1>

        <p class="lead">
            ${spot.type} · ${spot.mood}
        </p>

        <div class="detail-grid">

            <div>
                <div class="detail-photo">
                    ${
                        spot.photo
                        ? `<img src="${spot.photo}" alt="${spot.name}">`
                        : "Foto lokasi belum tersedia"
                    }
                </div>

                <h2>Deskripsi</h2>
                <p>${spot.description}</p>

                <div class="tag-row">
                    ${spot.facilities.map(f => `<span>${f}</span>`).join("")}
                </div>
            </div>

            <aside class="detail-info">
                <h2>Tentang Tempat</h2>

                <p>Informasi dan gambaran tempat belajar.</p>

                <hr>

                <b>Kategori</b>
                <p>${categoryText} / ${spot.type}</p>

                <b>Suasana</b>
                <p>${spot.mood}</p>

                <b>Fasilitas</b>
                <p>${spot.facilities.join(" · ")}</p>

                <a class="button-link" href="${mapUrl}">
                    Lihat Lokasi di Map →
                </a>

                <button
                    type="button"
                    class="favorite-button ${isFavorite ? "saved" : ""}"
                    id="favorite-button">
                    ${isFavorite ? "♥ Hapus dari Favorit" : "♡ Tambahkan ke Favorit"}
                </button>
            </aside>

        </div>
    `;

    // Mengatur tombol favorit
    const favoriteButton = document.getElementById("favorite-button");

    favoriteButton.addEventListener("click", () => {

        let currentFavorites = getFavorites();

        if (currentFavorites.includes(spot.id)) {

            currentFavorites = currentFavorites.filter(
                favoriteId => favoriteId !== spot.id
            );

        } else {

            currentFavorites.push(spot.id);
        }

        saveFavorites(currentFavorites);

        const saved = currentFavorites.includes(spot.id);

        favoriteButton.textContent = saved
            ? "♥ Hapus dari Favorit"
            : "♡ Tambahkan ke Favorit";

        favoriteButton.classList.toggle("saved", saved);
    });
}
