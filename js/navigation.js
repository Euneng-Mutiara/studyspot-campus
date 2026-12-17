
const menuToggle = document.getElementById("menu-toggle");
const mainNavigation = document.getElementById("main-navigation");

if (menuToggle && mainNavigation) {

    // Membuka dan menutup menu
    menuToggle.addEventListener("click", function () {
        const isOpen = mainNavigation.classList.toggle("open");

        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
        );
    });

    // Menutup menu setelah pengguna memilih halaman
    mainNavigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            mainNavigation.classList.remove("open");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Buka menu navigasi");
        });
    });

    // Menutup menu jika tombol Escape ditekan
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            mainNavigation.classList.remove("open");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Menutup menu jika layar kembali ke ukuran desktop
    window.addEventListener("resize", function () {
        if (window.innerWidth > 650) {
            mainNavigation.classList.remove("open");
            menuToggle.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}
