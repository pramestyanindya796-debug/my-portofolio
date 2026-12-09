// featured = tampil di beranda, dark = kartunya berlatar gelap.
// Bidang yang dikosongkan tidak ikut ditampilkan di halaman detail.
export const projects = [
    {
        slug : 'iot-dashboard',
        title : 'IoT Dashboard',
        category : 'Website Dashboard',
        year : '2025',
        liveUrl : 'https://pramestyanindya796-debug.github.io/IoT_Dashboard/',
        repoUrl : 'https://github.com/pramestyanindya796-debug/IoT_Dashboard',
        featured : true,
        dark : true,

        summary : 'Dashboard pemantau suhu dan kelembapan ruangan yang menerima data sensor secara langsung lewat MQTT.',

        description : 'Sistem monitoring suhu dan kelembapan berbasis IoT. Sensor yang terpasang pada rangkaian membaca kondisi ruangan, lalu ESP32 mengolah data tersebut dan mengirimkannya melalui protokol MQTT. Data yang diterima kemudian ditampilkan di website secara real-time dalam bentuk angka dan grafik, sehingga perubahan kondisi ruangan bisa dipantau langsung dari browser tanpa perlu mengecek perangkat secara fisik.',

        problem : 'Pemantauan suhu dan kelembapan ruangan secara manual membutuhkan pengecekan langsung pada perangkat sensor. Hal ini membuat pengguna kesulitan mengetahui perubahan kondisi ruangan secara cepat dan berkelanjutan.',
        role : 'Mengembangkan website dashboard untuk menampilkan data suhu dan kelembapan dari sensor IoT. Bertanggung jawab dalam pembuatan antarmuka dashboard, integrasi komunikasi MQTT, serta visualisasi data secara real-time.',
        decision : 'Menggunakan HTML, CSS, dan JavaScript untuk membangun antarmuka dashboard yang ringan dan responsif, dengan Chart.js untuk menggambar grafiknya. Protokol MQTT dipilih sebagai media komunikasi antara perangkat IoT dan website karena mendukung pertukaran data secara real-time.',
        result : 'Berhasil membangun dashboard berbasis web yang dapat menampilkan data suhu dan kelembapan dari sensor IoT secara real-time dalam bentuk angka dan grafik. Pengguna dapat memantau perubahan kondisi ruangan melalui browser tanpa harus memeriksa perangkat secara langsung.',

        tech : ['HTML', 'CSS', 'JavaScript', 'Chart.js', 'MQTT'],
    },
    {
        slug : 'desa-wisata-prambanan',
        title : 'Website Profil Desa Wisata',
        category : 'Prambanan, Yogyakarta',
        year : '2025',
        liveUrl : 'https://pramestyanindya796-debug.github.io/desa-wisata/',
        repoUrl : 'https://github.com/pramestyanindya796-debug/desa-wisata',
        image : '/desa-wisata.webp',
        featured : true,
        dark : true,

        summary : 'Website profil desa wisata yang memperkenalkan sejarah, budaya, dan keindahan kawasan Candi Prambanan.',

        description : 'Website profil desa wisata yang memperkenalkan sejarah, budaya, dan keindahan kawasan Candi Prambanan. Dibangun menggunakan React dan Vite, dengan React Router sebagai pengatur perpindahan antarhalaman sehingga berpindah menu terasa instan tanpa memuat ulang browser. Setiap kartu budaya dapat diklik untuk menampilkan pop-up berisi penjelasan lengkap, dan seluruh tampilannya menyesuaikan diri mulai dari layar ponsel hingga desktop. Website ini diterbitkan secara otomatis ke GitHub Pages setiap kali kodenya diperbarui.',

        problem : 'Informasi mengenai sejarah, budaya, dan potensi wisata kawasan Prambanan tersebar di berbagai sumber. Dibutuhkan sebuah platform digital yang dapat menyajikan informasi wisata secara terstruktur, menarik, dan mudah diakses oleh pengunjung.',
        role : 'Mengembangkan website profil desa wisata menggunakan React. Bertanggung jawab dalam pembuatan antarmuka, penyusunan komponen halaman, implementasi navigasi antarhalaman, serta fitur pop-up informasi budaya dan penyesuaian tampilan responsif.',
        decision : 'Menggunakan React untuk membangun antarmuka berbasis komponen agar kode lebih terstruktur dan mudah dikembangkan. Vite digunakan sebagai build tool dengan konfigurasi bawaan template React, sedangkan React Router diterapkan untuk mengatur navigasi antarhalaman tanpa memuat ulang browser.',
        result : 'Berhasil membangun website profil desa wisata yang menyajikan informasi sejarah, budaya, dan potensi wisata Prambanan. Website dilengkapi navigasi antarhalaman, pop-up informasi pada kartu budaya, serta tampilan responsif yang dapat diakses melalui perangkat desktop maupun mobile.',
        tech : ['React', 'Vite', 'React Router', 'CSS'],
    },
]
