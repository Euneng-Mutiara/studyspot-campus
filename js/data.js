// DATA TEMPAT: ganti deskripsi, fasilitas, foto, dan koordinat setelah observasi lapangan.
const studySpots = [
    {
        id: "perpustakaan Syech Yusuf", name: "Perpustakaan Syech Yusuf",
        category: "Library",
        type: "Indoor",
        mood: "Tenang",
        facilities: ["Wi-Fi", "Area Belajar", "Indoor"],
        description: "Tempat belajar untuk membaca, mencari referensi, dan mengerjakan tugas.",
        photo: 'images/perpus.jpeg',
        lat: -5.206849170851207,
        lng: 119.49772606091094
    },
    {
        id: "taman Dharma Wanita", name: "Taman Dharma Wanita",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Sejuk",
        facilities: ["Area Terbuka", "Tempat Duduk"],
        description: "Area terbuka yang dapat menjadi pilihan untuk belajar santai, nongkrong, diskusi.",
        photo: 'images/tamandw.jpeg',
        lat: -5.205944184345776,
        lng: 119.49770631267174
    },
    {
        id: "taman saintek", name: "Taman SainTek",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Wi-fi", "Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, bisa untuk menulis laprak, nongkrong.",
        photo: 'images/tamansaintek.jpeg',
        lat: -5.205383,
        lng: 119.497288
    },
    {
        id: "gazebo saintek", name: "Gazebo SainTek",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi.",
        photo: 'images/gazebosaintek.jpeg',
        lat: -5.206089,
        lng: 119.497343
    },
    {
        id: "gazebo lapangan uin", name: "Gazebo lapangan uin",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, nongkrong.",
        photo: 'images/gazebolapbol.jpeg',
        lat: -5.205346,
        lng: 119.497878
    },
    {
        id: "gazebo Audit", name: "Gazebo Audit uin",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi.",
        photo: 'images/gazeboaudit.jpeg',
        lat: -5.204586,
        lng: 119.494741
    },
    {
        id: "taman pln", name: "Taman PLN UIN",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, nongkrong.",
        photo: 'images/tamanpln.jpeg',
        lat: -5.206988890638342,
        lng: 119.49819424970636
    },
    {
        id: "gazebo tarbiyah", name: "Gazebo Tarbiyah",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, nongkrong.",
        photo: 'images/gazebotarbiyah.jpeg',
        lat: -5.207621,
        lng: 119.498408
    },
    {
        id: "gazebo rusunawa", name: "Gazebo Rusunawa",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, nongkrong.",
        photo: 'images/gazeborusun.jpeg',
        lat: -5.207237,
        lng: 119.497275
    },
    {
        id: "gazebo hukum", name: "Gazebo Hukum",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, nongkrong.",
        photo: 'images/gazebohukum.jpeg',
        lat: -5.206819, 
        lng:  119.499377
    },
    {
        id: "gazebo lapangan rektorat", name: "Gazebo Lapangan Rektorat",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, nongkrong, berteduh orang upacara.",
        photo: 'images/gazebodpnrek.jpeg',
        lat: -5.2041505588603565, 
        lng:  119.49570762805237 
    },
    {
        id: "gazebo fkik", name: "Gazebo FKIK",
        category: ["Discussion", "Outdoor"],
        type: "Outdoor",
        mood: "Santai",
        facilities: ["Outdoor", "Area Diskusi"],
        description: "Area yang dapat digunakan untuk belajar atau berdiskusi, nongkrong, berteduh orang upacara.",
        photo: 'images/gajebofkik.png',
        lat: -5.205338,  
        lng: 119.498720 
    },
];
// Isi lat dan lng dengan koordinat GPS/Google Maps hasil survei. Jangan menebak koordinat.
