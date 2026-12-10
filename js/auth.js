// Login/Register hanya simulasi frontend. Tidak membuat akun dan tidak menyimpan password.
const login = document.getElementById("login-form");
if (login) login.addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("auth-message").textContent = "Ini hanya simulasi login. Kamu tetap bisa menjelajahi SpotUIN tanpa akun.";
});
const register = document.getElementById("register-form");
if (register) register.addEventListener("submit", e => {
    e.preventDefault();
    const p = register.querySelectorAll('input[type="password"]');
    if (p[0].value !== p[1].value) {
        document.getElementById("register-message").textContent = "Password dan konfirmasi password belum sama.";
        return;
    } document.getElementById("register-message").textContent = "Simulasi berhasil. Tidak ada akun yang disimpan. Silakan kembali ke Home atau Map.";
});
