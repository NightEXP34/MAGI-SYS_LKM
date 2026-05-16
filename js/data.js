const SITE_DATA = {

  // ─── GROUP / PILOT STATUS ─────────────────────────────────
  group: {
    name:       "UNIT-03 // KELOMPOK OSPEK",
    codename:   "GRP-03",
    division:   "INFORMATIKA — ANGKATAN 2025",
    faculty:    "Fakultas Ilmu Komputer",
    university: "Universitas Pasundan",
    status:     "ACTIVE",
    sync_rate:  "87.4%",
    stability:  "NOMINAL",
    coordination: "SYNCHRONIZED"
  },

  // ─── MEMBERS ──────────────────────────────────────────────
  members: [
    { index: "M1", name: "SHAFA RABBANI FITYATUL MUKARRAMAH", role: "EVA Operator",    sync: null,  status: "OPERATOR", photo: null },
    { index: "M2", name: "AINI NURFADHILAH",                  role: "EVA Operator",    sync: null,  status: "OPERATOR", photo: null },
    { index: "01", name: "FAUZI AWALUDIN KAMAL",              role: "Ketua Kelompok",  sync: "96%", status: "ONLINE",   photo: null },
    { index: "02", name: "RAMA MORISTA PRATAMA",              role: "Anggota",         sync: "87%", status: "ONLINE",   photo: null },
    { index: "03", name: "CANDRA DARAJAT",                    role: "Anggota",         sync: "ERR", status: "UNKNOWN",  photo: null },
    { index: "04", name: "ALFIDI RAHADIANTO",                 role: "Anggota",         sync: "83%", status: "ONLINE",   photo: null },
    { index: "05", name: "MUHAMMAD ARSYA ANUGRAH PUTRA",      role: "Anggota",         sync: "89%", status: "ONLINE",   photo: null },
    { index: "06", name: "NANDA SINTIA PUTRI",                role: "Anggota",         sync: "81%", status: "ONLINE",   photo: null },
    { index: "07", name: "MUHAMMAD MUFTI FARIED",             role: "Anggota",         sync: "85%", status: "ONLINE",   photo: null },
    { index: "08", name: "TIARA WILDA NURHAYATI",             role: "Anggota",         sync: "80%", status: "ONLINE",   photo: null },
    { index: "09", name: "MUHAMMAD YUSUF ISKANDAR",           role: "Anggota",         sync: "88%", status: "ONLINE",   photo: null },
    { index: "10", name: "LUTHFIYYAH RAMA SAUSAN",            role: "Anggota",         sync: "84%", status: "ONLINE",   photo: null },
    { index: "11", name: "AZIZAH DWI SURYANINGTYAS",          role: "Anggota",         sync: "82%", status: "ONLINE",   photo: null },
  ],

  // ─── MEETINGS ─────────────────────────────────────────────
  meetings: [
    {
      id:       1,
      slug:     "meeting1",
      percent:  20,
      status:   "COMPLETE",
      lock:     "active",
      title:    "INISIALISASI SISTEM",
      subtitle: "PERKENALAN & ORIENTASI DASAR",
      date:     "2026-04-25",
      dateDisplay: "25 APRIL 2026",
      time:     "08:00 — 12:00 WIB",
      location: "Gedung A — Aula Utama",
      facilitator: "Panitia LKM 2026",
      modules:  3,
      notes: [
        "Semua peserta hadir tepat waktu sesuai protokol.",
        "Materi perkenalan berjalan sesuai jadwal yang ditetapkan.",
        "Kelompok berhasil menyelesaikan semua sesi hari pertama.",
        "Koordinasi antar anggota mulai terbentuk dengan baik."
      ],
      materials: [
        {
          code:    "MAT-01A",
          index:   "01",
          title:   "ANALISIS & PENGEMBANGAN MASYARAKAT",
          speaker: "Pemateri: A. Ace | Moderator: A. Aria M.P.",
          description:
            "Proses memahami kondisi masyarakat secara menyeluruh untuk merancang dan melaksanakan upaya perubahan yang bertujuan meningkatkan kualitas hidup masyarakat secara berkelanjutan. Mencakup analisis mendalam, perencanaan program, dan evaluasi dampak.",
          topics: [
            "Tiga perspektif organisasi: Perumusan, Implementasi, Evaluasi",
            "Analisis masyarakat: proses memahami kondisi suatu kelompok secara sistematis",
            "Pengembangan masyarakat: proses terencana untuk meningkatkan kualitas hidup",
            "Contoh: pemberdayaan, pemanfaatan potensi, penyelesaian masalah",
            "Tujuan: meningkatkan kesejahteraan sosial & ekonomi, mengembangkan potensi lokal",
            "Prinsip: partisipasi aktif, keadilan sosial, kemandirian, berbasis data, inklusivitas",
            "Metode: observasi, wawancara, FGD, survei, Participatory Rural Appraisal, Social Mapping",
            "Faktor pendorong internal & eksternal (globalisasi, teknologi, kebijakan pemerintah)",
            "Alat analisis: Strength, Weakness, Opportunity, Threats (SWOT)",
            "Tahapan: identifikasi masalah → analisis kebutuhan → perencanaan → implementasi → evaluasi → keberlanjutan",
            "Tantangan: partisipasi masyarakat rendah, keterbatasan sumber daya, konflik kepentingan"
          ],
          status: "DATA LOADED"
        },
        {
          code:    "MAT-01B",
          index:   "02",
          title:   "DINAMIKA SOSIAL & POLITIK",
          speaker: "Pemateri: A. Arul | Moderator: —",
          description:
            "Kajian tentang pergerakan dan perubahan dalam struktur sosial-politik masyarakat. Meliputi ideologi, sikap kritis, peran teknologi, serta bagaimana mahasiswa informatika dapat berkontribusi dalam ekosistem informasi yang sehat.",
          topics: [
            "Ideologi kiri & kanan muncul saat reformasi Prancis (kiri: komunis/sosialis; kanan: konservatif)",
            "Konsep dasar ideologi: kesejahteraan (tengah), ketertiban berbasis aturan (kanan → kapitalisme)",
            "Moderat & kritis: sikap salah = fanatik buta (tidak mampu menganalisis secara objektif)",
            "Sikap benar: mampu berpikir objektif dari 2 sisi",
            "Moderat: pandangan lebih luas, pemikiran ke depan",
            "Kritis: sebelum bertindak, selalu dipikirkan lebih dahulu",
            "Teknologi: membypass informasi — Positif: mempercepat akses; Negatif: Hoax",
            "Peran mahasiswa informatika: edukasi kepada keluarga (minimal) tentang literasi digital",
            "Fungsi utama web resmi: pusat konsolidasi data, penyebaran manifesto, loket pelaporan publik",
            "Kredibilitas informasi di website resmi lebih sulit ditambah dibanding standar medsos",
            "Target konten: pencapaian jumlah media blow-up, pihak yang dituju, skenario, dll."
          ],
          status: "DATA LOADED"
        },
        {
          code:    "MAT-01C",
          index:   "03",
          title:   "MANAJEMEN AKSI",
          speaker: "Pemateri: A. Dafri",
          description:
            "Pemahaman tentang aksi demonstrasi sebagai model penyampaian pendapat, aspirasi, dan tuntutan secara kolektif. Mencakup mekanisme keputusan, perangkat aksi, perancangan, dan hal-hal yang perlu diperhatikan dalam pelaksanaan aksi.",
          topics: [
            "Aksi (demonstrasi): model penyampaian pendapat/tuntutan dengan massa tertentu & teknik tertentu tanpa birokrasi",
            "Tujuan demonstrasi: menekan pembuat keputusan untuk melakukan sesuatu",
            "Latar belakang: menutupnya jalur penyampaian aspirasi/tuntutan — metode dialog",
            "Aspirasi rakyat diabaikan oleh anggota legislatif",
            "Landasan hukum: UU No. 9/1998 tentang Mekanisme Penyampaian Pendapat di Muka Umum",
            "Mekanisme keputusan aksi: analisis menggunakan SWOT (diskusi awal → pembentukan tim → diskusi lanjutan → aksi di lapangan)",
            "Perangkat aksi: koordinator lapangan, orator, negosiator, agitator, logistik, tim kreatif, humas & media, border bar, dokumenter tim",
            "Merancang aksi: planning perangkat, pelaksanaan, laporan pasca-aksi",
            "Hal yang perlu diperhatikan: Tema/Grand Issue (up to date & relevan)",
            "Sasaran target: pencapaian jumlah media blow-up dan pihak yang dituju",
            "Skenario mencakup: rute, tokoh orator, happening art, dll."
          ],
          status: "DATA LOADED"
        }
      ]
    },

   {
      id:       2,
      slug:     "meeting2",
      percent:  40,
      status:   "COMPLETE",
      lock:     "active",
      title:    "KALIBRASI PROTOKOL I",
      subtitle: "OTORITAS INFORMASI & RETORIKA",
      date:     "2026-05-02",
      dateDisplay: "02 MAY 2026",
      time:     "08:00 — 12:00 WIB",
      location: "Gedung B — TRIGATRA",
      facilitator: "Panitia LKM 2026",
      modules:  2,
      notes: [
        "Semua peserta hadir tepat waktu sesuai protokol.",
        "Materi perkenalan berjalan sesuai jadwal yang ditetapkan.",
        "Kelompok berhasil menyelesaikan semua sesi hari kedua.",
        "Koordinasi antar anggota mulai terbentuk dengan baik."
      ],
      materials: [
        {
          code:    "MAT-02A",
          index:   "01",
          title:   "OTORITAS INFORMASI",
          speaker: "Pemateri: A. Ikmal",
          description:
            "Tingkat kredibilitas dan keahlian yang dimiliki sumber informasi (individu, lembaga, atau media) dalam menyajikan data yang akurat dan dapat dipertanggungjawabkan. Mengcskup cara untuk menilai validitas informasi, mencegah hoaks, serta membangun literasi digital di era banjir data",
          topics: [
            "Definisi otoritas informasi: kemampuan pemimpin dalam mengelola, , merahasiakan data untuk menjaga stabilitas dan kedaulatan organisasi",
            "Tiga pilar utama: struktur, validasi, hak akses",
            "Informatika arsitektur hukum: digital soveignity, otoritas tertinggi",
            "Kritik sistomik 2025: 58 juta data pendidikan jatuh ketangan sindikat jahat",
            "Vaws IGRS Komdigi: insiden & kronologi celah keamanan pada sistem IGRS membocorkan aset rahasia, kebocoran footage game rahasia yang belum rilis",
            "Klarifikasi otoritas akses: ",
            "Publik → profil, agenda, berita umum → transparansi",
            "Interrnal → draf keputusan → manajemen & taktis",
            "Rahasia → data kader, strategi → proteksi",
            "Korelasi kompleksitas & resiko: semakin besar otoritas informasi, semakin tinggi resiko yang harus diintegrasi oleh seorang pemimpin"
          ],
          status: "DATA LOADED"
        },
        {
          code:    "MAT-02B",
          index:   "02",
          title:   "RETORIKA",
          speaker: "Pemateri: A. Abdillah",
          description:
            "Seni atau teknik berkomunikasi secara persuasif melalui pilihan kata, struktur argumen, dan gaya penyampaian, baik lisan maupun tulisan. mencakup bagaimana pembicara atau penulis mempengaruhi sikap, keyakinan, dan tindakan audiens menggunakan strategi seperti ethos (kredibilitas), pathos (emosi), dan logos (logika)",
          topics: [
            "Definisi Retorika: Seni berbicara secara epik atau persuasi untuk mempengaruhi suatu kelompok agar suatu ajakan itu tersampaikan. Retorika tidak boleh pasif agar penyampaian tidak membosankan. Retorika bukan teori, tetapi praktik nyata yang harus terus diasah",
            "Tujuan: untuk mempengaruhi audiens dengan menggunakan bahasa yang tepat dan juga strategis",
            "Prinsip dasar: ",
            "Ethos (kredibilitas): pembicara yang berkaitan dengan kualitas, kepercayaan, dan kemampuan orang yang menyampaikan materi",
            "Pathos (emosi): yaitu cara pembicara memengaruhi perasaan audiens agar lebih tertarik dan terhubung dengan isi pembicaraan",
            "Logos  (logika): yaitu penyampaian yang berdasarkan fakta, data, dan alasan yang masuk akal sehingga mudah dipahami dan diterima",
            "Ruang lingkup:",
            "Teknik bicara: story telling, bahasa tubuh & intonasi, struktur yang jelas, data & contoh konkret, Latihan",
            "Memahami audience dan gaya bicara: harus cermat dalam memperhatikan, background audience, penyesuaian gaya bicara (formal atau non-formal), gunakan istilah yang relevan dengan audience",
            "Peran Emosi, Logika, Dan Kredibilitas: sangat penting dimiliki oleh seseorang yang beretorika dengan penyampaian yang persuasif. Emosi dan logika untuk relevan, kredibilitas itu kemampuan pribadi seseorang yang beretorika"
          ],
          status: "DATA LOADED"
        }
      ]
    },

    {
      id:       3,
      slug:     "meeting3",
      percent:  60,
      status:   "COMPLETE",
      lock:     "active",
      title:    "KALIBRASI PROTOKOL II",
subtitle: "ANALISIS, PEMBANGUNAN & PERANCANGAN ORGANISASI, & KEKELUARGAAN",
      date:     "2026-05-03",
      dateDisplay: "03 MAY 2026",
      time:     "08:00 — 13:00 WIB",
      location: "Gedung C — GOR MASHUD",
      facilitator: "Panitia LKM 2026",
      modules:  3,
      notes: [
        "Semua peserta hadir tepat waktu sesuai protokol.",
        "Materi perkenalan berjalan sesuai jadwal yang ditetapkan.",
        "Kelompok berhasil menyelesaikan semua sesi hari ketiga.",
        "Koordinasi antar anggota mulai terbentuk dengan baik."
      ],
materials: [
        {
          code:    "MAT-03A",
          index:   "01",
          title:   "ANALISIS ORGANISASI",
          speaker: "Pemateri: A. Fauzan",
          description:
            "pendekatan sistematis untuk memahami struktur, proses, budaya, dan kinerja suatu organisasi. mencakup kajian tentang bagaimana elemen-elemen seperti hierarki, pembagian kerja, sistem komunikasi, pengambilan keputusan, serta faktor lingkungan eksternal mempengaruhi efektivitas dan keberlanjutan organisasi.",
          topics: [
            "Pengertian:  Analisis organisasi adalah proses memahami kondisi organisasi untuk menemukan masalah, potensi, dan arah perbaikan",
            "Tujuan: Menahui kondisinya keorganisasi, mengidentifikasi akar masalah, mendukung keputusan yang lebih tepat, menjadi dasar perbaikan strategi",
            "Ruang Lingkup: Internal → struktur, SDM, budaya kerja, komunikasi, Eksternal → peluang, tantangan, aturan, Hubungan keduanya → faktor luar mempengaruhi gerak organisasi.",
           "Prinsip yang harus dijaga: Ilmiah, Rasional, Objektif, Kritis, Empiris-teoritis.",
            "Cara Mengumpulkan dana Membaca Data: Observasi terhadap aktivitas, Wawancara atau diskusi, Studi dokumen seperti aturan, program kerja, Klasifikasi temuan menjadi masalah, potensi, peluang, dan Risiko berdasarkan SWOT",
            "Analisis Menuju Problem Solving: Temukan fakta utama, Cari akar masalah, Susun alternatif solusi, Tentukan yindak lanjut",
            "Inti Problem Solving: Solusi harus menjawab masalah yang nyata, Prioritas ditentukan berdasarkan data dan dampak, Keputusan harus bisa dilaksanakan oleh organisasi, Evaluasi diperlukan untuk melihat efektivitas solusi",
            "Evaluasi itu ada di akhir. Sedangkan analisis itu ada di awal, saat berlangsung dan di akhir"
          ],
          status: "DATA LOADED"
        },
        {
          code:    "MAT-03B",
          index:   "02",
          title:   "PENGEMBANGAN & PEMBANGUNAN ORGANISASI",
          speaker: "Pemateri: A. Wildan",
          description:
            "serangkaian upaya terencana dan berkelanjutan untuk meningkatkan efektivitas organisasi melalui intervensi yang berakar pada nilai-nilai humanis, partisipasi, dan proses kolaboratif",
          topics: [
            "Pengertian Pembangunan: Proses terencana untuk meningkatkan efektivitas organisasi, Fokus pada perbaikan sistem, struktur, budaya dan sumber daya manusia, Melibatkan perubahan berkelanjutan demi tujuan jangka panjang",
            "Tujuan: Meningkatkan produktivitas dan efisiensi kerja, Menyesuaikan organisasi dengan perubahan lingkungan, Meningkatkan kualitas SDM dan kepemimpinan, Menciptakan budaya kerja yang positif",
            "Pengertian Pengembangan: Proses berkelanjutan untuk meningkatkan kemampuan organisasi, Melibatkan intervensi terhadap pelaku, stuktur dan teknologi, Bertujuan mencapai efektivitas organisasi jangka panjang",
            "Ciri_ciri: Berorientasi pada perubahan yang terencana, Melibatkan seluruh anggota organisasi, Bersifat partisipatif dan kolaboratif, Fokus pada peningkatan efektivitas kinerja.",
            "Faktor Pendukung: Kepemimpina yang visioner, Budaya organisasi yang adaptif, Sistem komunikasi yang efektif, SDM yang kompeten dan terbuka terhadap perubahan.",
            "Tahapan: Identifikasi kebutuhan perubahan, Perencanaan interverensi dan strategi, Implementasi perubahan, Evaluasi dan tindak lanjut.",
            "Manfaat: Meningkatkan efektivitas organisasi, Meningkatkan komunikasi internal, Membentuk anggota yang unggulan, Meningkatkan mutu produk dan layanan.",
            "Pengembangan dan Pembangunan Organisasi ini sangat penting untuk keberlanjutan. Pada pelaksanaannya diperlukan perencanaan, partisipasi dan evaluasi berlanjut agar dapat membentuk organisasi yang adaptif, efektif dan produktif."
          ],
          status: "DATA LOADED"
        },
        {
          code:    "MAT-03C",
          index:   "03",
          title:   "KEKELUARGAAN",
          speaker: "Pemateri: The. Anisa",
          description:
            "nilai dan suasana kebersamaan di mana setiap individu merasa terhubung bukan hanya oleh kepentingan formal, tetapi oleh rasa saling memiliki, peduli, dan bertanggung jawab layaknya keluarga. mencakup pentingnya empati, gotong royong, musyawarah, serta komunikasi yang hangat dan setara.",
          topics: [
            "Definisi: Sebuah ikatan emosional antar anggota yang didasarkan pada rasa saling percaya, menghormati, dan melindungi.",
            "Visi: Menjadikan sebuah organisasi sebagai ekosistem yang mendukung pertumbuhan individu sekaligus mencapai tujuan bersama.",
            "Untuk membangun rasa kekeluargaan, dibutuhkan 4 pilar penting: Komunikasi Terbuka: Tidak ada sekat informasi yang kaku; berani berpendapat tanpa rasa takut, Saling Percaya (Trust): Meyakini bahwa setiap anggota memberikan yang terbaik untuk tim, Rasa Memiliki (Sense of Belonging): Merasa bahwa kemajuan organisasi adalah tanggung jawab bersama, Kepedulian (Empathy): Peka terhadap kondisi rekan kerja, baik secara profesional maupun personal.",
            "Mengapa kekeluargaan itu penting?: Meningkatkan Loyalitas: Anggota yang merasa disayangi cenderung bertahan lebih lama, Mengurangi Konflik Mederasi: Perbedaan pendapat diselesaikan dengan diskusi, bukan ego, Meningkatkan Produktivitas: Lingkungan yang nyaman membuat kreativitas mengalir lebih lancar, Mental Health: Mengurangi tingkat stres kerja karena adanya sistem pendukung (support system).",
            "Tantangan: Ego Sektoral: Merasa divisinya lebih penting dari yang lain, Senioritas Berlebihan: Adanya jarak yang terlalu lebar antara senior dan junior, Kurangnya Transparansi: Informasi yang tertutup memicu prasangka, Kesibukan Tugas: Terlalu fokus pada target teknis hingga lupa menjalin relasi manusiawi.",
            "Langkah nyata: Gathering/Bonding: Kegiatan santai di luar jam kerja (makan bareng, outbound), Apresiasi Kecil: Merayakan ulang tahun anggota atau pencapaian kecil (ucapan selamat/hadiah), Sesi Curhat (Sharing Session): Menyediakan waktu khusus untuk mendengar keluh kesah anggota, Budaya Tolong, Maaf, dan Terima Kasih: Membiasakan tiga kata sakti ini dalam interaksi sehari-hari.",
            "Peran pemimpin: Mendengarkan lebih banyak daripada memerintah, Menjadi teladan dalam bersikap rendah hati, Adil dalam memberikan sanksi maupun penghargaan, Mengetahui kondisi anggotanya (tidak hanya soal tugas, tapi juga kabar mereka)."
          ],
          status: "DATA LOADED"
        }
      ]
    },

    {
      id:       4,
      slug:     "meeting4",
      percent:  80,
      status:   "COMPLETE",
      lock:     "active",
      title:    "SINKRONISASI LANJUT I",
       date:     "2026-05-16",
      dateDisplay: "16 MAY 2026",
      time:     "08:00 — 14:00 WIB",
      location: "Gedung B — TRIGATRA",
      facilitator: "Panitia LKM 2026",
    },

    {
      id:       5,
      slug:     "meeting5",
      percent:  99,
      status:   "PENDING",
      lock:     "locked",
      title:    "SINKRONISASI FINAL",
    }
  ]

};

// ─── HELPER FUNCTIONS ─────────────────────────────────────
function getMeetingById(id) {
  return SITE_DATA.meetings.find(m => m.id === id) || null;
}

function getMeetingBySlug(slug) {
  return SITE_DATA.meetings.find(m => m.slug === slug) || null;
}

function getGroupData() {
  return SITE_DATA.group;
}

function getMembers() {
  return SITE_DATA.members;
}
