
// Membuat kartu rekomendasi lokasi
function spotCard(spot) {

    return `
        <article class="spot-card">

            <a href="detail.html?id=${encodeURIComponent(spot.id)}">

                <div class="photo-placeholder">
                    ${
                        spot.photo
                        ? `<img src="${spot.photo}" alt="${spot.name}">`
                        : "Tambahkan foto lokasi"
                    }
                </div>

                <h3>${spot.name}</h3>

                <p>${spot.type} · ${spot.mood}</p>

            </a>

        </article>
    `;
}

// Mengambil area kartu di halaman Home
const homeCards = document.getElementById("home-cards");

// Menampilkan maksimal 6 lokasi rekomendasi
if (homeCards) {
    homeCards.innerHTML = studySpots
        .slice(0, 6)
        .map(spotCard)
        .join("");
}
