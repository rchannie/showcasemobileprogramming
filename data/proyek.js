/*
 * DATA WEBSITE SHOWCASE IK300 MOBILE PROGRAMMING
 * Cukup edit file ini untuk mengganti isi website.
 *
 * Aturan singkat:
 * - Teks yang belum ada biarkan kosong ("") atau hapus barisnya.
 * - Gambar tidak perlu ditulis di sini selama nama file mengikuti format
 *   dan disimpan di folder assets/proyek/Kxx/ (lihat README.md):
 *     Kxx_logo.webp, Kxx_foto.webp, Kxx_ss01.webp, Kxx_ss02.webp, dan seterusnya
 *     Kxx_Slide.pdf, Kxx_SKPL.pdf, Kxx_PanduanPengguna.pdf
 *   Tombol Slide, SKPL, dan Panduan Pengguna otomatis muncul kalau file-nya ada.
 *   Kalau berkas disimpan di tempat lain, isi tautan.slide, tautan.skpl, atau tautan.panduan.
 * - Kartu memakai tangkapan layar pertama sebagai sampul. Untuk memakai yang lain,
 *   isi sampul dengan nomornya, misalnya sampul: 3 untuk Kxx_ss03.webp.
 * - Jenjang boleh lebih dari satu, tulis "SMA/SMK". Proyek akan muncul di kedua filter.
 * - Tautan APK, GitHub, video demo, dan demo (web atau Figma) ditulis di bagian "tautan".
 *   Video bisa berupa tautan YouTube atau tautan file Google Drive.
 */

window.SITUS = {
  judulKecil: "Tugas Besar Pengganti UAS",
  mataKuliah: "IK300 Mobile Programming",
  kelas: "PILKOM 5A 2024",
  programStudi: "Pendidikan Ilmu Komputer",
  fakultas: "Fakultas Pendidikan Matematika dan Ilmu Pengetahuan Alam",
  universitas: "Universitas Pendidikan Indonesia",
  dosen: "Erlangga, S.Kom., M.T.",
  pengantar:
    "Halaman ini memuat aplikasi pembelajaran yang dikembangkan setiap kelompok, lengkap dengan video demo, tangkapan layar, dan berkas unduhannya.",

  // "kartu" atau "lengkap": tampilan yang muncul pertama kali.
  tampilanAwal: "kartu",

  // true: kolom yang masih kosong ditandai "Belum diisi" (berguna selama pengisian data).
  // false: kolom kosong disembunyikan.
  tandaiKolomKosong: false
};

window.PROYEK = [
  {
    kelompok: 1,
    tim: "Tim OJOL",
    nama: "OJOL: Optimalize Journey Ordered Logic",
    jenjang: "SMK",
    deskripsiSingkat:
      "Game edukasi Android yang mengubah pseudocode menjadi perjalanan ojol di peta Bandung untuk melatih logika pemrograman.",
    deskripsiLengkap: [
      "OJOL: Optimalize Journey Ordered Logic merupakan game edukasi mobile yang mengajak peserta didik belajar logika pemrograman melalui simulasi perjalanan ojek online di Kota Bandung. Pemain menyusun pseudocode berbahasa Indonesia, kemudian aplikasi memproses kode tersebut dan memvisualisasikan gerak motor pada peta jalan.",
      "Pendekatan ini membantu menghubungkan instruksi program dengan akibat yang dapat diamati secara langsung. Aplikasi menyediakan editor kode, pemeriksaan kesalahan, simulasi gerak, tantangan yang melatih sekuensial, percabangan, dan perulangan, serta penilaian bintang berdasarkan jumlah baris kode (LOC). Data permainan dan progres disimpan secara lokal, sehingga alur permainan tidak memerlukan backend."
    ],
    targetPengguna:
      "Peserta didik kelas X SMK yang sedang mempelajari materi Algoritma dan Pemrograman Dasar.",
    fitur: [
      { nama: "Editor pseudocode", penjelasan: "Pemain menulis kode dengan nomor baris, pewarnaan sintaks, penghitung LOC, dan penyimpanan draf." },
      { nama: "Kompilator mini", penjelasan: "Lexer, parser, dan interpreter memeriksa sintaks serta menerjemahkan kode menjadi langkah gerak." },
      { nama: "Peta dan animasi motor", penjelasan: "Gerak motor divisualisasikan mengikuti jaringan jalan Bandung dari data OpenStreetMap yang dibundel lokal." },
      { nama: "Tantangan logika", penjelasan: "Tantangan melatih konsep sekuensial, percabangan, dan perulangan melalui pseudocode." },
      { nama: "Penilaian dan progres", penjelasan: "Hasil diberi 0 sampai 3 bintang berdasarkan LOC, lalu bintang terbaik dan draf disimpan secara lokal." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Daftar tantangan",
      "Tantangan terkunci dan terbuka",
      "Tujuan tercapai dengan 3 bintang",
      "Editor pseudocode",
      "Pesan kesalahan dari kompilator",
      "Simulasi rute di peta Bandung"
    ],
    // Gambar sampul di kartu: tangkapan layar ke-6 (peta), permintaan kelompok.
    sampul: 6,
    anggota: [
      { nama: "Ananta Syawal Utama", peran: "Level Technical Designer, Writer" },
      { nama: "Dhendi Syafa Athallah Putra", peran: "Frontend Developer, Build and Release Engineer" },
      { nama: "Misyel Aulia Azahara", peran: "QA Tester, Documentation" },
      { nama: "Zelina Aurora Devianda Vega", peran: "QA Tester, Documentation" }
    ],
    teknologi: "React Native, AsyncStorage (tanpa backend)",
    platform: "Android",
    tautan: {
      apk: "https://drive.google.com/file/d/14P1256xSdIxdKGB-H8uvFhkfT-mICOCf/view",
      github: "https://github.com/gunma77/ojol",
      video: "https://www.youtube.com/watch?v=Q4SnFf7y6BQ"
    }
  },

  {
    kelompok: 2,
    tim: "Caelastis Dorothea",
    nama: "DebugMe",
    jenjang: "SMK",
    deskripsiSingkat:
      "DebugMe adalah aplikasi mobile interaktif berbasis microlearning dan gamifikasi untuk membantu siswa SMK memahami konsep logika pemrograman dan struktur percabangan secara bertahap.",
    deskripsiLengkap: [
      "Banyak siswa pemula kesulitan memahami alur pengambilan keputusan logika dalam pemrograman. Selama ini, pembelajaran sering terpaku pada hafalan sintaks, dan porsi latihannya belum disusun bertahap sesuai tingkat pemahaman dasar siswa.",
      "DebugMe dikembangkan sebagai aplikasi pembelajaran yang mengusung pendekatan microlearning (materi dipecah menjadi bagian kecil yang fokus) dan gamifikasi. Aplikasi ini menyajikan materi percabangan secara terstruktur, mulai dari logika dasar hingga tantangan akhir.",
      "DebugMe membantu siswa memvisualisasikan alur logika tanpa sekadar menghafal kode. Dengan interactive challenge, evaluasi langsung (instant feedback), dan kesempatan memperbaiki kesalahan (heart system), aplikasi ini dapat meningkatkan motivasi belajar mandiri siswa di luar jam sekolah sekaligus membantu guru memantau progres siswa."
    ],
    targetPengguna:
      "Siswa SMK Program Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG) Fase E (kelas X) dan pembelajar pemula. Sasaran sekundernya adalah guru pemrograman yang membutuhkan media pembelajaran pendukung.",
    fitur: [
      { nama: "Learning Path", penjelasan: "Materi percabangan disusun berjenjang dari dasar logika hingga tantangan akhir, dan level baru terbuka setelah materi sebelumnya dikuasai." },
      { nama: "Microlearning", penjelasan: "Materi disajikan dalam porsi kecil yang terfokus, lengkap dengan contoh kode sederhana." },
      { nama: "Interactive Challenge", penjelasan: "Evaluasi interaktif setelah materi, seperti melengkapi kondisi, memilih operator logika, dan menyusun potongan kode." },
      { nama: "Instant Feedback", penjelasan: "Petunjuk perbaikan langsung saat jawaban salah, dengan sistem nyawa (heart) yang membatasi percobaan." },
      { nama: "Progress dan Gamification", penjelasan: "Poin XP, streak harian, dan lencana pencapaian untuk memotivasi dan melacak progres siswa." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Learning path modul percabangan",
      "Detail level IF ELSE",
      "Materi microlearning",
      "Umpan balik jawaban salah",
      "Umpan balik jawaban benar",
      "Pelajaran selesai"
    ],
    anggota: [
      { nama: "Anggia Dhini Hanifa", peran: "Frontend akun dan navigasi, wireframe, design system" },
      { nama: "Bhismart Sopian Sihombing", peran: "Konten materi dan soal, pengujian aplikasi" },
      { nama: "Muhammad Iqbal Al-Ayyasy", peran: "Database dan backend (autentikasi, level, progres)" },
      { nama: "Nopsandi Natanael", peran: "Logika gamifikasi (XP, hati, streak, achievement)" },
      { nama: "Syifa Aleyda Nur Fauziyah", peran: "Desain UI, aset maskot, frontend layar materi dan soal" }
    ],
    teknologi: "React Native (Expo, TypeScript), Supabase (Auth, Edge Functions), PostgreSQL",
    platform: "Android",
    tautan: {
      apk: "https://drive.google.com/file/d/14E-3xjL0iuaIZdT5gQDD0PPBKfFLzIf9/view",
      github: "https://github.com/Syifaal02/DebugMe",
      video: "https://youtu.be/y0TeYSGdDeQ",
      slide: "https://drive.google.com/file/d/1XE8jjmCwnIgdBQeEuJbaSbZfa0bFfGOX/view"
    }
  },

  {
    kelompok: 3,
    tim: "PenaGuru",
    nama: "PenaGuru",
    jenjang: "SMA/SMK",
    deskripsiSingkat:
      "Aplikasi Android dan web untuk guru SMA/SMK: mencatat pengamatan harian siswa, mengolah nilai berbobot, menyusun draf rapor dengan Gemini, dan memantau kelas perwalian.",
    deskripsiLengkap: [
      "Guru SMA/SMK, terutama pengampu Informatika dan mapel kejuruan, mengajar banyak kelas sekaligus. Pengamatan harian tentang siswa jarang sempat dicatat, sehingga saat rapor ditulis guru mengandalkan ingatan. Akibatnya deskripsi rapor cenderung seragam, siswa yang mulai tertinggal terlambat diketahui, dan pembagian kelompok praktikum sering tidak seimbang.",
      "PenaGuru memindahkan pencatatan itu ke ponsel guru. Satu catatan berisi siswa, tag pengamatan, skor Pengetahuan, Keterampilan, dan Sikap, serta catatan singkat yang bisa didiktekan, dan tetap tersimpan saat tidak ada internet. Catatan dan nilai berbobot diolah menjadi status siswa (Aman, Perhatian, Kritis), kelompok belajar yang seimbang, dan draf rapor dari Google Gemini yang wajib disunting guru sebelum diajukan ke wali kelas.",
      "Guru menghemat waktu administrasi, siswa mendapat umpan balik yang sesuai dengan catatan perkembangannya, dan wali kelas bisa mengirim pesan perkembangan ke orang tua lewat WhatsApp."
    ],
    targetPengguna:
      "Guru mata pelajaran dan wali kelas SMA/SMK, terutama pengampu Informatika dan mapel kejuruan RPL/TKJ. Siswa dan orang tua menerima hasilnya berupa umpan balik dan pesan perkembangan.",
    fitur: [
      { nama: "Jurnal pengamatan harian", penjelasan: "Mencatat satu atau banyak siswa dengan tag, skor tiga ranah, dan dikte suara. Catatan tetap tersimpan saat luring." },
      { nama: "Dashboard kelas dan nilai", penjelasan: "Rata-rata capaian kelas, status siswa Aman, Perhatian, Kritis, serta nilai berbobot dengan status TUNTAS atau REMEDIAL." },
      { nama: "Draf rapor dengan Gemini", penjelasan: "Menyusun keunggulan, rekomendasi, dan narasi rapor dari riwayat jurnal siswa untuk disunting guru." },
      { nama: "Wali kelas dan kelompok belajar", penjelasan: "Wali kelas meninjau rapor semua mapel dan mengirim pesan ke orang tua, guru membagi kelompok yang seimbang." },
      { nama: "Asisten guru", penjelasan: "Tanya jawab dengan Gemini yang membaca ringkasan nilai dan jurnal kelas, misalnya untuk menentukan siswa yang perlu remedial." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Beranda guru",
      "Dashboard kelas dan nilai",
      "Catat jurnal pengamatan",
      "Profil capaian siswa",
      "Halaman wali kelas",
      "Asisten guru"
    ],
    anggota: [
      { nama: "Muhamad Akbar Imron", peran: "Ketua proyek, integrasi AI dan backend" },
      { nama: "Nasywah Aqila Vadrian", peran: "Desain UI/UX dan frontend" },
      { nama: "Naufal Dzaky", peran: "Frontend dan fitur audio" },
      { nama: "Salsabila Ramadhani Hasan", peran: "Frontend, pengujian, dan analisis kebutuhan" }
    ],
    teknologi: "React Native (Expo SDK 57, TypeScript), Supabase, PostgreSQL, Google Gemini API",
    platform: "Android, Web",
    tautan: {
      apk: "https://drive.google.com/file/d/1a269pUXx2eCLtVTUqA0P_I7GpR6nJ0wP/view",
      github: "https://github.com/akbarimron/Penaguru-dashboard-app",
      video: "https://youtu.be/i6YzKEwpZQ8",
      demo: "https://penaguruku.vercel.app",
      labelDemo: "Versi web"
    }
  },

  {
    kelompok: 4,
    tim: "Emcok (EMpat COde Kantin)",
    nama: "CodeKantin",
    jenjang: "SMA",
    deskripsiSingkat:
      "Media belajar interaktif Stack (LIFO) dan Queue (FIFO) untuk siswa SMA dengan analogi dapur restoran: antrean pelanggan di kasir dan tumpukan piring di rak.",
    deskripsiLengkap: [
      "Stack (LIFO) dan Queue (FIFO) adalah konsep dasar struktur data dalam mata pelajaran Informatika. Konsep ini abstrak, sehingga siswa sering tertukar menentukan elemen mana yang keluar lebih dulu, terutama jika hanya belajar dari teks dan gambar statis.",
      "CodeKantin menghadirkan simulasi interaktif dengan analogi dapur restoran yang dekat dengan keseharian siswa. Queue digambarkan sebagai antrean pelanggan di kasir, sedangkan Stack digambarkan sebagai tumpukan piring di rak. Setiap operasi (enqueue, dequeue, push, pop) langsung terlihat dalam animasi, disertai pseudocode yang menyala baris demi baris, pesan overflow/underflow, dan fitur putar ulang langkah. Mode Tebak melatih siswa memprediksi urutan keluar elemen, lalu memberikan penjelasan langkah demi langkah dan diagnosis miskonsepsi.",
      "Siswa dapat belajar secara mandiri dan bertahap dengan umpan balik langsung serta motivasi dari XP, poin, dan lencana. Guru dapat menambahkan soal sendiri ke bank soal yang langsung digunakan oleh semua siswa."
    ],
    targetPengguna:
      "Siswa SMA kelas X sampai XII yang mempelajari struktur data pada mata pelajaran Informatika, serta guru Informatika sebagai pengguna pendukung.",
    fitur: [
      { nama: "Simulasi Antrean (Queue)", penjelasan: "Melayani pelanggan di kasir dengan enqueue dan dequeue, lengkap dengan animasi, pseudocode yang menyala, pesan overflow/underflow, dan putar ulang langkah." },
      { nama: "Simulasi Tumpukan (Stack)", penjelasan: "Menaruh dan mengambil piring di rak dengan push dan pop. Penanda TOP dan isi struktur data terlihat di setiap langkah." },
      { nama: "Mode Tebak", penjelasan: "Kuis 5 soal untuk memprediksi urutan keluar elemen, dengan penjelasan langkah demi langkah, diagnosis miskonsepsi, serta hadiah XP dan poin." },
      { nama: "Bandingkan Stack vs Queue", penjelasan: "Memasukkan makanan yang sama ke Queue dan Stack secara bersamaan untuk melihat perbedaan urutan keluarnya." },
      { nama: "Bank Soal Guru", penjelasan: "Guru dapat membuat, mengubah, menonaktifkan, dan menghapus soal. Kunci jawaban dihitung otomatis dan soal aktif tampil di Mode Tebak." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Beranda",
      "Simulasi antrean kasir (Queue)",
      "Simulasi tumpukan piring (Stack)",
      "Mode Tebak",
      "Bandingkan Queue dan Stack",
      "Bank soal guru"
    ],
    anggota: [
      { nama: "Belva Risma Aydina", peran: "UI/UX" },
      { nama: "Muhammad Baihaqi Bashair", peran: "UI/UX" },
      { nama: "Nur Azizah Santoso", peran: "Pemrograman dan panduan pengguna" },
      { nama: "Raisyah Alika Salam", peran: "Materi, soal, dan laporan progres" }
    ],
    teknologi: "React Native (Expo SDK 58, TypeScript), Supabase (Auth, Storage), PostgreSQL",
    platform: "Android",
    tautan: {
      apk: "https://drive.google.com/file/d/1aZ-ao752BBGd0yrSsrGfLdIqOlElX9sg/view",
      github: "https://github.com/nrzzhs/codekantin",
      video: "https://youtu.be/xPnw31t-yr0"
    }
  },

  {
    kelompok: 5,
    tim: "Tim RAKSARA",
    nama: "RAKSARA",
    jenjang: "SMK",
    deskripsiSingkat:
      "Aplikasi Android media pembelajaran Informatika SMK: kelas digital, materi, tugas, latihan soal bernilai otomatis, presensi, dan progres belajar dalam satu aplikasi.",
    deskripsiLengkap: [
      "Siswa SMK mempelajari konsep Informatika yang abstrak (sistem operasi, jaringan, pemrograman), tetapi materi, tugas, nilai, presensi, dan pengumuman masih tersebar di grup chat, berkas kiriman, dan buku presensi. Siswa sulit melacak materi yang belum dipelajari, tenggat tugas, dan bagian yang perlu diperkuat, sementara guru terbebani koreksi latihan dan rekap manual.",
      "RAKSARA menyatukan kelas digital (gabung dengan kode kelas), materi bergambar, video, dan modul, tugas berkas, latihan pilihan ganda yang dinilai otomatis beserta pembahasan, presensi, jadwal, pengumuman, progres belajar, rekap kelas (CSV), dan Pustaka Materi umum yang diisi tim. Ada tiga peran, yaitu Siswa, Guru, dan Pengelola Materi, ditemani maskot Raksa.",
      "Siswa belajar runtut dengan umpan balik langsung dan tahu materi mana yang di bawah KKM, guru menghemat waktu administrasi dan penilaian, dan data kelas aman karena dilindungi Row Level Security."
    ],
    targetPengguna:
      "Siswa SMK kelas X sampai XII (khususnya RPL dan TKJ) dan guru mata pelajaran Informatika atau kejuruan TIK. Konten Pustaka dikelola oleh Tim RAKSARA.",
    fitur: [
      { nama: "Kelas Digital", penjelasan: "Guru membuat kelas dan membagikan kode 6 karakter, lalu siswa bergabung dengan kode tersebut." },
      { nama: "Materi Kelas dan Pustaka Materi", penjelasan: "Materi gambar, video, audio, dan modul PDF. Siswa menandai selesai dan melanjutkan bab berikutnya." },
      { nama: "Tugas dan Latihan Soal Otomatis", penjelasan: "Tugas unggah berkas bertenggat, serta latihan pilihan ganda yang dinilai otomatis di server lengkap dengan pembahasan." },
      { nama: "Presensi, Jadwal, dan Pengumuman", penjelasan: "Guru mencatat hadir, izin, sakit, atau alpa, menyusun jadwal mingguan, dan mengirim pengumuman ke kelas." },
      { nama: "Progres Belajar dan Rekap Kelas", penjelasan: "Siswa melihat nilai, kehadiran, dan materi di bawah KKM, sementara guru mengunduh rekap kelas dalam CSV." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Pilih peran",
      "Beranda siswa",
      "Progres belajar siswa",
      "Beranda guru",
      "Presensi",
      "Beranda pengelola materi"
    ],
    anggota: [
      { nama: "Annisa Fitriani Lestari", peran: "Navigasi, autentikasi, dan kelas" },
      { nama: "Khairatul Husna Tartila", peran: "Basis data Supabase dan administrasi" },
      { nama: "Holfiza Anhar", peran: "Tugas dan latihan soal" },
      { nama: "Muhammad Ikman Maulana", peran: "Materi dan komponen UI" },
      { nama: "Rianti Agustini", peran: "Progres, dashboard, dan rekap" }
    ],
    teknologi: "React Native (Expo SDK 58, JavaScript), Supabase (Auth, RPC, Row Level Security, Storage), PostgreSQL",
    platform: "Android",
    tautan: {
      apk: "https://drive.google.com/file/d/1Uyhq4I1UyODdyjbmTxaBVI3V0FFciKRM/view",
      github: "https://github.com/tartila112/raksara-team",
      video: "https://youtu.be/EG8dHRTqdl8"
    }
  },

  {
    kelompok: 6,
    tim: "AlgoTrace",
    nama: "AlgoTrace",
    jenjang: "SMA/SMK",
    deskripsiSingkat:
      "Aplikasi belajar yang memvisualisasikan linear search, binary search, bubble sort, dan selection sort langkah demi langkah, dilengkapi latihan tebak langkah dan kuis.",
    deskripsiLengkap: [
      "Banyak siswa kesulitan memahami cara kerja algoritma pencarian dan pengurutan karena materi biasanya disajikan secara statis lewat teks dan gambar. Siswa diminta menelusuri (tracing) nilai variabel dan isi larik langkah demi langkah di kertas, tetapi tidak bisa melihat prosesnya bergerak dan tidak mendapat umpan balik saat salah.",
      "AlgoTrace menampilkan setiap langkah algoritma secara animatif: elemen yang dibandingkan, ditukar, atau dicari ditandai, baris pseudocode yang sedang berjalan disorot, dan nilai variabel diperlihatkan. Siswa juga berlatih menebak langkah berikutnya dan mengerjakan kuis dengan pembahasan, sementara poin, level, streak, dan lencana menjaga motivasi belajar.",
      "Siswa memahami logika algoritma dengan lebih cepat dan bisa belajar mandiri kapan saja, bahkan tanpa internet, karena semua data tersimpan di HP. Akun bersifat opsional untuk mencadangkan progres dan memulihkannya di perangkat lain."
    ],
    targetPengguna:
      "Siswa SMA/SMK kelas 10 yang mempelajari Informatika (algoritma pencarian dan pengurutan), serta pemula yang baru belajar pemrograman.",
    fitur: [
      { nama: "Visualisasi Langkah demi Langkah", penjelasan: "Animasi empat algoritma dengan kontrol maju, mundur, dan putar, sorotan baris pseudocode, nilai variabel, serta data yang bisa diubah sendiri." },
      { nama: "Tebak Langkah", penjelasan: "Latihan menebak langkah berikutnya dari data acak, dilengkapi petunjuk, umpan balik langsung, dan penjelasan logika penelusuran." },
      { nama: "Kuis dan Pembahasan", penjelasan: "5 soal per algoritma dengan umpan balik benar atau salah, pembahasan, skor, dan perolehan XP." },
      { nama: "Materi Interaktif", penjelasan: "Penjelasan konsep, contoh data yang bisa diketuk, pseudocode, serta template program Python dan C++ untuk setiap algoritma." },
      { nama: "Progres dan Gamifikasi", penjelasan: "XP, level, streak harian, 8 lencana, akurasi, dan rekomendasi materi berikutnya, dengan cadangan progres lewat akun opsional." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Beranda",
      "Daftar materi",
      "Visualisasi Bubble Sort langkah demi langkah",
      "Tebak langkah berikutnya",
      "Pilih topik kuis",
      "Progres belajar dan lencana"
    ],
    anggota: [
      { nama: "Ariel Hidayatul Faqih", peran: "Perancang teknis" },
      { nama: "Duan Jhon Steven Sinaga", peran: "User flow dan wireframe" },
      { nama: "Lutfiyanti Hegar Astuti", peran: "Mockup UI" },
      { nama: "Septin Sehawati Br Pandiagan", peran: "Solusi dan fitur" },
      { nama: "Siti Ayu", peran: "Mockup UI" }
    ],
    teknologi: "React Native (Expo SDK 58, TypeScript), Node.js + Express 5 (opsional untuk akun), SQLite, AsyncStorage",
    platform: "Android, iOS, Web",
    tautan: {
      apk: "https://drive.google.com/file/d/1u3ZEmPd9e24yH_yjlPFkF3Y4Iung3zEB/view",
      github: "https://github.com/arielfaqih/algotrace",
      video: "https://youtu.be/MgIUCpEvwUA",
      demo: "https://www.figma.com/design/Y5axZ2cgrB0tn1hyeLVUtX/MOPRO-ALGOTRACE?node-id=0-1",
      labelDemo: "Desain Figma"
    }
  },

  {
    kelompok: 7,
    tim: "",
    nama: "SQLidik",
    jenjang: "SMK",
    deskripsiSingkat:
      "Game detektif Android untuk belajar SQL. Siswa SMK menyelidiki kejadian di sekolah dengan menulis query untuk mencari bukti, sedangkan guru memberi tugas dan memantau progres melalui Mode Kelas.",
    deskripsiLengkap: [
      "Basis data adalah salah satu kompetensi utama siswa SMK jurusan Rekayasa Perangkat Lunak. Bagi banyak siswa, SQL terasa abstrak karena latihan di kelas biasanya berupa soal lepas tanpa konteks, sehingga siswa menghafal sintaks tanpa memahami alasan sebuah query ditulis.",
      "SQLidik mengemas latihan SQL sebagai game detektif. Siswa menyelidiki kejadian sehari-hari di sekolah dengan menulis query untuk mencari bukti, lalu menuduh pelaku. Materi disusun bertahap dari SELECT sampai JOIN, dapat dimainkan tanpa internet, dan memberi umpan balik langsung saat query salah.",
      "Bagi guru, SQLidik menyediakan Mode Kelas untuk memberi tugas bertenggat, melihat riwayat query setiap siswa, dan mengetahui konsep yang belum dikuasai."
    ],
    targetPengguna:
      "Siswa SMK jurusan Rekayasa Perangkat Lunak (RPL) yang mempelajari basis data, serta guru pengampu yang ingin memberi tugas dan memantau latihan SQL siswa.",
    fitur: [
      { nama: "Kasus detektif", penjelasan: "Lima berkas berisi 10 kasus utama, mulai dari SELECT, WHERE, LIKE, agregasi, sampai JOIN. Siswa mencari bukti dengan query lalu menuduh pelaku." },
      { nama: "Terminal Query dan Mode Blok", penjelasan: "Query diketik langsung atau disusun dari blok, dijalankan pada basis data di perangkat, lalu diperiksa dengan pesan kesalahan yang mudah dipahami." },
      { nama: "Kasus Harian dan Ruang Arsip", penjelasan: "Satu kasus singkat setiap hari untuk menjaga streak, ditambah 25 latihan tanpa skor dan Buku Catatan Detektif." },
      { nama: "Progres dan hadiah", penjelasan: "Bintang, XP, koin untuk membuka petunjuk, pangkat, dan lencana. Dapat dimainkan offline tanpa akun." },
      { nama: "Mode Kelas", penjelasan: "Guru membuat kelas, memberi tugas bertenggat, melihat dasbor dan riwayat query siswa, mengunduh rekap CSV, serta membuat kasus sendiri." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Papan kasus",
      "Pembuka berkas dan kartu konsep SELECT",
      "Terminal SQL mode ketik",
      "Terminal SQL mode blok",
      "Memilih tersangka",
      "Kasus selesai"
    ],
    anggota: [
      { nama: "Hanif Habiburrahman", peran: "FastAPI, PostgreSQL, autentikasi, dan Mode Kelas" },
      { nama: "Kaisya Azzahra Salsabila", peran: "Mesin kasus, Terminal Query, Mode Blok, dan pemeriksa jawaban" },
      { nama: "Kayla Emira Qonitah", peran: "Layar dan komponen tampilan" },
      { nama: "Muhammad Raditya Santosa", peran: "Integrasi aplikasi dengan API dan build APK" },
      { nama: "Rifa Nur Habibah", peran: "Cerita, basis data kasus, dan aset pixel art" }
    ],
    teknologi: "React Native (Expo SDK 58), SQLite, FastAPI, PostgreSQL",
    platform: "Android",
    tautan: {
      apk: "https://drive.google.com/file/d/1n-v4_i81-hq_8nMPYJLhzAnosao-S-ZG/view",
      github: "https://github.com/rchannie/sqlidik",
      demo: "https://www.figma.com/design/CLFBOcMFX4ANTKQICzJ7yW/SQLidik-Grand-Design?node-id=0-1",
      labelDemo: "Desain Figma",
      video: "https://youtu.be/GdippHEfcds"
    }
  },

  {
    kelompok: 8,
    tim: "FlipWorks",
    nama: "FlipCode",
    jenjang: "SMA/SMK",
    deskripsiSingkat:
      "Aplikasi belajar pemrograman adaptif untuk siswa pemula: materi lewat flashcard singkat, kuis dengan umpan balik instan, dan jalur belajar yang menyesuaikan level dan progres.",
    deskripsiLengkap: [
      "Pada mata pelajaran Algoritma dan Pemrograman, siswa pemula sering kesulitan memahami konsep yang abstrak seperti variabel, tipe data, dan operator. Keterbatasan jam tatap muka juga membuat siswa jarang mendapat latihan mandiri dengan umpan balik instan, padahal kecepatan belajar setiap siswa berbeda.",
      "FlipCode menyajikan materi lewat flashcard berbasis microlearning, satu kartu satu konsep kecil beserta contoh kode singkat. Siswa mengerjakan tes awal untuk menentukan level, lalu berlatih lewat kuis 5 soal dengan umpan balik dan penjelasan. Urutan topik dan tingkat kesulitan menyesuaikan skor tes dan kuis. Jika jawaban salah, tombol \"Buka kartu terkait\" mengarahkan siswa kembali ke flashcard yang relevan.",
      "Siswa dapat memahami variabel, tipe data, dan operator sesuai kemampuan dan kecepatan masing-masing, belajar mandiri kapan saja dan di mana saja, serta memantau konsep yang sudah dan belum dikuasai lewat layar progres."
    ],
    targetPengguna:
      "Siswa pemula SMA/SMK yang sedang menempuh mata pelajaran Algoritma dan Pemrograman dan membutuhkan sarana belajar mandiri di luar waktu tatap muka.",
    fitur: [
      { nama: "Jalur belajar adaptif", penjelasan: "Tes awal 9 soal menentukan level awal tiap topik, lalu level naik, tetap, atau turun sesuai hasil kuis 5 soal." },
      { nama: "Flashcard interaktif", penjelasan: "Kartu yang dibalik dengan animasi: istilah di depan, definisi, contoh kode, dan analogi di belakang." },
      { nama: "Latihan interaktif", penjelasan: "Kuis pilihan ganda per level dengan umpan balik instan, penjelasan jawaban, dan tombol menuju flashcard terkait." },
      { nama: "Pelacakan progres", penjelasan: "Persentase kartu dikuasai, skor kuis terakhir, status tiap topik, dan daftar konsep yang perlu diulang." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Flashcard sisi pertanyaan",
      "Flashcard sisi penjelasan",
      "Jalur belajar",
      "Progres belajar",
      "Pengaturan dan jenjang sekolah",
      "Kuis jawaban benar",
      "Kuis jawaban salah dengan kartu terkait"
    ],
    // Gambar sampul di kartu: tangkapan layar ke-3 (halaman utama).
    sampul: 3,
    anggota: [
      { nama: "Aisyah", peran: "Desainer UI" },
      { nama: "Arya Rayi Ananta", peran: "Pengembang" },
      { nama: "Aura Putri Kireina", peran: "Pengembang" },
      { nama: "Azmi Muhammad Rizqi", peran: "Penulis konten" },
      { nama: "Citra Syavira Rahmadani", peran: "Penguji dan dokumentasi" }
    ],
    teknologi: "React Native (Expo), Express.js (Railway), Supabase",
    platform: "Android",
    tautan: {
      apk: "https://drive.google.com/file/d/1sgtkt0RN7Jz6qP94uBijBqQHgV_JFcL4/view",
      github: "https://github.com/auraakr/FlipCode",
      video: "https://youtu.be/j5A1Dy6cH50"
    }
  },

  {
    kelompok: 9,
    tim: "NettoWork",
    nama: "Network Adventure",
    jenjang: "SMA/SMK",
    deskripsiSingkat:
      "Aplikasi mobile pembelajaran Jaringan Komputer interaktif dengan microlearning, simulasi jaringan drag-and-drop, flashcards, dan sistem gamifikasi untuk belajar yang seru dan adaptif.",
    deskripsiLengkap: [
      "Memahami konsep dasar Jaringan Komputer kerap menjadi hambatan bagi siswa SMK maupun mahasiswa tingkat awal karena banyaknya terminologi asing, materi yang cenderung abstrak, dan minimnya fasilitas laboratorium untuk praktik. Akibatnya, topik jaringan dasar sering dianggap rumit dan sulit dipelajari secara mandiri.",
      "Network Adventure menyajikan materi dalam format microlearning berdurasi 3 sampai 5 menit, dilengkapi simulasi virtual perakitan dan pemecahan masalah jaringan, flashcards interaktif, kuis singkat, serta rekomendasi materi otomatis sesuai titik lemah pengguna.",
      "Gamifikasi berupa XP, level, achievement, dan daily streak mendorong motivasi belajar, sehingga peserta didik dapat berlatih konsep jaringan secara mandiri kapan pun tanpa bergantung pada laboratorium fisik."
    ],
    targetPengguna:
      "Siswa SMA/SMK atau mahasiswa tingkat awal yang sedang mempelajari dasar-dasar Jaringan Komputer.",
    fitur: [
      { nama: "Personalized Microlearning dan Network Map", penjelasan: "Jalur belajar berbasis level yang menyajikan konsep dasar jaringan secara ringkas dalam 3 sampai 5 menit." },
      { nama: "Network Troubleshooting Challenge", penjelasan: "Studi kasus interaktif seperti menambahkan perangkat baru atau memperbaiki koneksi yang terputus." },
      { nama: "Interactive Flashcards dan Quick Quiz", penjelasan: "Kartu balik untuk istilah dan konsep jaringan, dilengkapi kuis singkat dan rekomendasi pengulangan materi." },
      { nama: "Gamification Engine dan Progress Tracker", penjelasan: "XP, kenaikan level, achievement, dan pemantauan daily streak." }
    ],
    // Keterangan tangkapan layar, berurutan sesuai file Kxx_ss01.webp, Kxx_ss02.webp, dst.
    tangkapanLayar: [
      "Beranda",
      "Pembuka level",
      "Materi singkat",
      "Flashcard istilah jaringan",
      "Kuis kilat",
      "Hasil kuis dan hadiah"
    ],
    anggota: [
      { nama: "Aggum Muhammad Rachman", peran: "UI/UX Designer dan Content Writer" },
      { nama: "Muhammad Raiya Al Faatih", peran: "Simulation dan Feature Developer" },
      { nama: "Najmi Nur Layaliani", peran: "Frontend Mobile Developer" },
      { nama: "Virgiani Azali Ishmah", peran: "Backend dan Database Developer" }
    ],
    teknologi: "React Native (Expo), Node.js (Express.js), MySQL",
    platform: "Android",
    tautan: {
      apk: "https://drive.google.com/file/d/1ermFruvqiwjJO62zMCuz4ydxV6cDKOOQ/view",
      github: "https://github.com/najmiw019/network-adventure-mopro",
      video: "https://youtu.be/V_nSNyos-ss"
    }
  }
];
