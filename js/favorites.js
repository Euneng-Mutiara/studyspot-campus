
// Mengambil area daftar favorit
const favoriteCards = document.getElementById("favorite-cards");

// Mengambil data favorit dari localStorage
function getFavorites() {
    return JSON.parse(localStorage.getItem("spotuin-favorites") || "[]");
}

// Menyimpan perubahan favorit
function saveFavorites(favorites) {
    localStorage.setItem(
        "spotuin-favorites",
        JSON.stringify(favorites)
    );
}

// Menampilkan daftar favorit
function renderFavorites() {

    const favoriteIds = getFavorites();

    const favoriteSpots = studySpots.filter(
        spot => favoriteIds.includes(spot.id)
    );

    // Jika belum ada favorit
    if (favoriteSpots.length === 0) {

        favoriteCards.innerHTML = `
            <div class="favorite-empty">
                <h2>Belum Ada Tempat Favorit</h2>
                <p>
                    Kamu belum menyimpan tempat belajar.
                    Yuk, cari lokasi yang kamu sukai!
                </p>
                <a class="button-link" href="map.html">
                    Jelajahi Study Spots
                </a>
            </div>
        `;

        return;
    }

    // Menampilkan kartu favorit
    favoriteCards.innerHTML = favoriteSpots.map(spot => `
        <article class="spot-card">

            <a href="detail.html?id=${encodeURIComponent(spot.id)}">

                <div class="photo-placeholder">
                    ${
                        spot.photo
                        ? `<img src="${spot.photo}" alt="${spot.name}">`
                        : "Foto lokasi belum tersedia"
                    }
                </div>

                <h3>${spot.name}</h3>
                <p>${spot.type} · ${spot.mood}</p>

            </a>

            <button
                type="button"
                class="remove-favorite"
                data-id="${encodeURIComponent(spot.id)}">
                Hapus dari Favorit
            </button>

        </article>
    `).join("");

    // Mengatur tombol hapus favorit
    document.querySelectorAll(".remove-favorite").forEach(button => {

        button.addEventListener("click", () => {

            const id = decodeURIComponent(button.dataset.id);

            const updatedFavorites = getFavorites().filter(
                favoriteId => favoriteId !== id
            );

            saveFavorites(updatedFavorites);

            renderFavorites();
        });
    });
}

// Menampilkan favorit pertama kali
renderFavorites();
