// DATA TEMPAT: ganti deskripsi, fasilitas, foto, dan koordinat setelah observasi lapangan.
const studySpots = [
    {
        id: "perpustakaan", name: "Perpustakaan",
        category: "Library",
        type: "Indoor",
        mood: "Tenang",
        facilities: ["Wi-Fi", "Area Belajar", "Indoor"],
        description: "Tempat belajar untuk membaca, mencari referensi, dan mengerjakan tugas. Lengkapi deskripsi ini berdasarkan hasil observasi kelompok.",
        photo:'images/perpus.jpeg',
        lat: -5.206771,
        lng: 119.497441
    },
    {
        id: "taman-kampus", name: "Taman Kampus",
        category: "Outdoor",
        type: "Outdoor",
        mood: "Sejuk",
        facilities: ["Area Terbuka", "Tempat Duduk"],
        description: "Area terbuka yang dapat menjadi pilihan untuk belajar santai. Pastikan fasilitas dan kondisi tempat sesuai hasil observasi.",
        photo: "",
        lat: null,
        lng: null
    },
    {
        id: "taman-saintek", name: "Taman SainTek",
        category: "Discussion",
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Wi-Fi", "Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi. Perbarui informasi berdasarkan kondisi sebenarnya.",
        photo: "",
        lat: null,
        lng: null
    }
];
// Isi lat dan lng dengan koordinat GPS/Google Maps hasil survei. Jangan menebak koordinat.
