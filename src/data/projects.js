export const projects = [
    {
        slug : 'iot-dashboard',
        title : 'IoT Dashboard',
        dark : true,
        caAtegory : 'Website Dashboard',
        liveUrl : 'https://pramestyanindya796-debug.github.io/IoT_Dashboard/',
        featured : true,
        description : 'Sistem monitoring suhu dan kelembapan berbasis IoT. Sensor yang terpasang pada rangkaian membaca kondisi ruangan, lalu Arduino Uno mengolah data tersebut dan mengirimkannya melalui protokol MQTT. Data yang diterima kemudian ditampilkan di website secara real-time dalam bentuk angka dan grafik, sehingga perubahan kondisi ruangan bisa dipantau langsung dari browser tanpa perlu mengecek perangkat secara fisik.',
    },

    {
        slug : 'desa-wisata-prambanan',
        title : 'Website Profil Desa Wisata',
        dark : true,
        liveUrl : 'https://pramestyanindya796-debug.github.io/desa-wisata/',
        featured : true,
        description : 'Website profil desa wisata yang memperkenalkan sejarah, budaya, dan keindahan kawasan Candi Prambanan. Dibangun menggunakan React dan Vite, dengan React Router sebagai pengatur perpindahan antarhalaman sehingga berpindah menu terasa instan tanpa memuat ulang browser. Setiap kartu budaya dapat diklik untuk menampilkan pop-up berisi penjelasan lengkap, dan seluruh tampilannya menyesuaikan diri mulai dari layar ponsel hingga desktop. Website ini diterbitkan secara otomatis ke GitHub Pages setiap kali kodenya diperbarui.',
        tech : ['React', 'Vite', 'React Router', 'CSS'],
        image : '/desa-wisata.webp',
    },
]