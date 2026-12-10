function spotCard(spot) {
    return `<article class="spot-card"><a href="detail.html?id=
${spot.id}"><div class="photo-placeholder">
${spot.photo ? `<img src="
${spot.photo}" alt="
${spot.name}">` : `<span>Tambahkan foto lokasi</span>`}</div><h3>
${spot.name}</h3><p>
${spot.type} · 
${spot.mood}</p></a></article>`;
}
const homeCards = document.getElementById("home-cards");
if (homeCards) homeCards.innerHTML = studySpots.map(spotCard).join("");
