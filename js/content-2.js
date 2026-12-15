/* Kandungan e-Module Smart Circle 1 — Bahagian 2 (Modul 3i, 3ii) */
window.MODULES = window.MODULES || [];

/* ============================ MODUL 3i ============================ */
window.MODULES.push({
  id: "m3i",
  no: "3i",
  title: "Syahadah & Tuntutannya",
  subtitle: "Kesaksian yang menuntut pembuktian",
  icon: "☝️",
  color: "#7c3aed",
  objectives: [
    "Memahami pengertian syahadah dan kandungan kalimah syahadah.",
    "Menghuraikan makna syahadah pertama dan kedua.",
    "Mengenal pasti tuntutan syahadah dan perkara yang membatalkannya."
  ],
  sections: [
    {
      title: "Muqaddimah: Ilmu Akan Hilang",
      blocks: [
        { type: "hadith", text: "Sesungguhnya Allah tidak mencabut ilmu sekaligus daripada dada manusia, tetapi Allah menghilangkan ilmu dengan mematikan para ulama. Apabila tiada lagi ulama, manusia memilih orang jahil sebagai pemimpin. Apabila ditanya, mereka berfatwa tanpa ilmu — mereka sesat dan menyesatkan.", src: "HR Muslim, daripada Abdullah bin 'Amr bin al-'As r.a." },
        { type: "tip", html: "Ulama “patah payah tumbuh, hilang payah berganti”. Tanggungjawab kita: menuntut ilmu agama di samping ilmu dunia, dan menyokong usaha melahirkan ulama." }
      ]
    },
    {
      title: "Pengertian Syahadah",
      blocks: [
        { type: "p", html: "<b>Syahadah</b> bermaksud pengetahuan, penerangan, perkhabaran dan pernyataan. Orang yang bersyahadah dipanggil 'bersaksi' kerana dia mengkhabarkan apa yang diketahuinya." },
        { type: "flip", items: [
          { f: "IKRAR", b: "<b>Pengakuan</b> — dilafazkan dengan lidah." },
          { f: "IKTIRAF", b: "<b>Pengiktirafan</b> — menerima dan mengakui kebenaran." },
          { f: "I'TIQAD", b: "<b>Kepercayaan</b> — tersimpul kukuh di dalam hati." }
        ]},
        { type: "ayat", text: "Apabila orang-orang munafik datang kepadamu, mereka berkata: Kami mengakui bahawa sesungguhnya engkau benar-benar Rasul Allah. Dan Allah mengetahui bahawa engkau benar-benar Rasul-Nya, dan Allah menyaksikan bahawa sesungguhnya orang-orang munafik itu pendusta.", src: "Surah al-Munafiqun: 1" },
        { type: "tip", html: "Jika pengakuan lidah bertentangan dengan hati, ia dinamakan <b>pengakuan dusta</b> kepada Allah." }
      ]
    },
    {
      title: "Syahadah Pertama: Nafi & Ithbat",
      blocks: [
        { type: "split", left: { t: "لَا إِلٰهَ", s: "LA ILAHA", b: "<b>NAFI</b> — menafikan (mengkufuri) segala tuhan selain Allah: taghut, hawa nafsu, harta, pangkat." }, right: { t: "إِلَّا ٱللّٰه", s: "ILLALLAH", b: "<b>ITHBAT</b> — menetapkan hanya Allah yang berhak dipatuhi, dicintai dan disembah." } },
        { type: "ayat", text: "…Sesiapa yang mengingkari taghut dan beriman kepada Allah, maka sesungguhnya dia telah berpegang kepada simpulan tali yang teguh yang tidak akan putus.", src: "Surah al-Baqarah: 256" },
        { type: "p", html: "<b>Pengertian Ilah yang sebenar</b> — ketik setiap satu:" },
        { type: "acc", items: [
          { t: "1. Tumpuan pengabdian", b: "Hanya Allah yang berhak disembah (al-Hajj: 77; al-An'am: 162; at-Taubah: 31)." },
          { t: "2. Tempat perlindungan", b: "“Hanya kepada Engkau kami sembah dan hanya kepada Engkau kami mohon pertolongan” (al-Fatihah: 5); al-Ma'idah: 76." },
          { t: "3. Tumpuan kecintaan", b: "“Orang-orang yang beriman itu amat cinta kepada Allah” (al-Baqarah: 165)." },
          { t: "4. Pemberi rezeki", b: "Manusia hanya perantara dan pemegang amanah (Fatir: 3; al-Mulk: 30)." },
          { t: "5. Sumber perundangan", b: "“Hukum itu hanyalah milik Allah” (Yusuf: 40); berhukum selain hukum Allah dilabel 'jahiliyyah' (al-Ma'idah: 50)." },
          { t: "6. Ketaatan mutlak", b: "Tiada yang wajib ditaati secara mutlak selain Allah (at-Taghabun: 16)." }
        ]}
      ]
    },
    {
      title: "Maksud 'Menyembah'",
      blocks: [
        { type: "p", html: "Perkataan <b>'abada / ibadah</b> bererti taat, patuh, kasih sayang dan memperhambakan diri. Menurut al-Qurtubi, “menyembah syaitan” (Yasin: 60) bermaksud taat kepada syaitan dengan melakukan maksiat." },
        { type: "story", title: "Kisah 'Adi bin Hatim", html: "Ketika Rasulullah SAW membaca at-Taubah: 31 — “Mereka menjadikan pendeta-pendeta dan rahib-rahib mereka sebagai tuhan selain Allah” — 'Adi (dahulunya Nasrani) berkata: <i>“Ya Rasulullah, kami tidak pernah menyembah mereka.”</i><br><br>Baginda menjawab: <i>“Bukankah mereka menghalalkan apa yang Allah haramkan dan mengharamkan apa yang Allah halalkan, lalu kamu mentaatinya? Itulah penyembahan kamu kepada mereka.”</i> (HR at-Tirmizi)" },
        { type: "check", q: "Berdasarkan kisah 'Adi bin Hatim, menyembah tidak terhad kepada sujud tetapi juga termasuk…", o: ["Menghormati guru", "Mentaati pihak yang menghalalkan yang haram dan mengharamkan yang halal", "Membaca kitab agama lain", "Berkawan dengan bukan Islam"], a: 1, e: "Taat secara mutlak kepada pihak yang mengubah hukum Allah ialah satu bentuk penyembahan." }
      ]
    },
    {
      title: "Syahadah Kedua",
      blocks: [
        { type: "p", html: "“Aku bersaksi bahawa Muhammad itu pesuruh Allah” — menerima kenabian Muhammad SAW dan semua yang dibawanya, melalui dua saluran: <b>lidah</b> (penjelasan & penyaksian) dan <b>perbuatan</b> (mengikut ajarannya)." },
        { type: "p", html: "<b>Syarat kesaksian ke atas Nabi SAW:</b>" },
        { type: "flip", items: [
          { f: "1. Terima ajarannya", b: "Menerima semua yang dibawa, tidak sebahagian. “Apa yang dibawa Rasul ambillah, apa yang dilarangnya tinggalkanlah” (al-Hasyr: 7)." },
          { f: "2. Kasih kepada Rasul", b: "Mengatasi kasih kepada diri, keluarga, harta dan manusia seluruhnya. Buktinya: taat walaupun bercanggah dengan kepentingan peribadi." },
          { f: "3. Tidak menghinanya", b: "Menjauhi perkataan/perbuatan yang menyakiti atau menghina Nabi dan sunnahnya (at-Taubah: 61)." },
          { f: "4. Rasul untuk semua", b: "Beriman bahawa baginda diutus untuk seluruh manusia, bukan bangsa Arab sahaja (Saba': 28)." }
        ]}
      ]
    },
    {
      title: "Tuntutan & Pembatal Syahadah",
      blocks: [
        { type: "p", html: "<b>Tuntutan syahadah:</b>" },
        { type: "list", ordered: true, items: [
          "Membenarkan segala yang datang daripada Allah dan Rasul-Nya (at-Tin: 7-8).",
          "Taat kepada Allah dan Rasul-Nya (an-Nisa': 80).",
          "Melaksanakan amar makruf dan nahi mungkar (Ali 'Imran: 110).",
          "Memberi wala' kepada orang mukmin (al-Ma'idah: 55-56).",
          "Melaksanakan hukum Kitab Allah dan Rasul-Nya (an-Nisa': 65)."
        ]},
        { type: "p", html: "<b>Perkara yang membatalkan syahadah</b> — asingkan mengikut kategori:" },
        { type: "sort", prompt: "Kategori pembatal syahadah:", buckets: ["I'tiqad", "Perkataan", "Perbuatan"], items: [
          { t: "Meyakini alam ini qadim, tiada pencipta", b: 0 },
          { t: "Ragu-ragu terhadap hukum Allah dalam al-Quran", b: 0 },
          { t: "Mengatakan hukum Islam sudah lapuk", b: 1 },
          { t: "Membaca ayat al-Quran secara mempersenda", b: 1 },
          { t: "Menyembah berhala", b: 2 },
          { t: "Menghalalkan yang haram dan mengharamkan yang halal", b: 2 }
        ]}
      ]
    },
    {
      title: "🩺 Info Perubatan",
      med: true,
      blocks: [
        { type: "med", title: "Syahadah = kesaksian; doktor juga seorang saksi", html: "Doktor kerap 'bersaksi': menandatangani sijil cuti sakit, laporan perubatan, sijil kematian dan memberi keterangan sebagai saksi pakar di mahkamah. Prinsip syahadah — <b>lidah selari dengan hati dan fakta</b> — menuntut integriti: tidak memalsukan MC, tidak mengubah rekod klinikal. Al-Munafiqun: 1 mengingatkan bahawa kesaksian yang tidak benar ialah dusta di sisi Allah." },
        { type: "med", title: "Nafi & Ithbat dalam diagnosis", html: "Proses klinikal menyerupai struktur kalimah tauhid: <b>nafi</b> — menyingkirkan diagnosis pembezaan (rule out) satu per satu; kemudian <b>ithbat</b> — mengesahkan diagnosis sebenar (rule in). Sebagaimana tauhid tidak sempurna tanpa menafikan selain Allah, diagnosis tidak kukuh tanpa menyingkirkan kemungkinan lain." },
        { type: "med", title: "Talqin & penjagaan paliatif", html: "Nabi SAW bersabda: <i>“Talqinkanlah orang yang hampir mati di antara kamu dengan La ilaha illallah.”</i> (HR Muslim). Dalam penjagaan akhir hayat (end-of-life care), keperluan rohani pesakit Muslim — termasuk talqin dengan lembut, tanpa memaksa — ialah sebahagian daripada penjagaan holistik yang disarankan dalam perubatan paliatif." },
        { type: "med", title: "Amar makruf dalam kesihatan awam", html: "Promosi kesihatan (berhenti merokok, pemakanan sihat, saringan kanser) ialah bentuk <b>amar makruf nahi mungkar</b> moden — salah satu tuntutan syahadah." },
        { type: "check", case: true, q: "Kes: Rakan sekelas meminta anda (houseman) menandatangani MC untuknya walaupun dia tidak sakit, kerana mahu bercuti. Berdasarkan konsep syahadah, apakah sikap yang betul?",
          o: ["Tandatangan sahaja kerana dia sahabat", "Tolak dengan baik kerana kesaksian palsu bercanggah dengan syahadah dan etika profesional", "Tandatangan tetapi tulis tarikh berbeza", "Suruh dia minta doktor lain"], a: 1,
          e: "Sijil perubatan ialah kesaksian. Kesaksian palsu ialah dusta — bercanggah dengan tuntutan syahadah dan Kod Etika Profesional." }
      ]
    }
  ],
  quiz: [
    { q: "Kalimah syahadah mengandungi tiga unsur iaitu…", o: ["Ikrar, iktiraf, i'tiqad", "Iman, Islam, ihsan", "Niat, ikhlas, amal", "Taat, takut, harap"], a: 0, e: "Ikrar (pengakuan), iktiraf (pengiktirafan) dan i'tiqad (kepercayaan)." },
    { q: "Lafaz 'La ilaha' dalam kalimah syahadah mewakili unsur…", o: ["Ithbat", "Nafi", "Tasdiq", "Ikrar"], a: 1, e: "La ilaha = nafi (menafikan semua tuhan); illallah = ithbat." },
    { q: "Surah al-Munafiqun ayat 1 menjelaskan bahawa pengakuan orang munafik ialah…", o: ["Diterima kerana dilafazkan", "Dusta kerana bertentangan dengan hati", "Separuh benar", "Wajib dihormati"], a: 1, e: "Allah menyaksikan bahawa orang munafik itu pendusta." },
    { q: "Dalil 'Ilah sebagai tempat perlindungan' — “Hanya kepada Engkau kami sembah dan hanya kepada Engkau kami mohon pertolongan” — terdapat dalam…", o: ["Al-Fatihah: 5", "Al-Ikhlas: 1", "Al-Baqarah: 255", "Yasin: 60"], a: 0, e: "Surah al-Fatihah ayat 5." },
    { q: "Kisah 'Adi bin Hatim menjelaskan bahawa ahli kitab 'menyembah' pendeta mereka dengan cara…", o: ["Sujud kepada mereka", "Mentaati mereka yang menghalalkan yang haram dan mengharamkan yang halal", "Memberi mereka harta", "Memuji mereka"], a: 1, e: "Ketaatan mutlak dalam mengubah hukum Allah ialah penyembahan (at-Taubah: 31)." },
    { q: "Penerimaan kenabian Muhammad SAW dibuat melalui dua saluran iaitu…", o: ["Hati dan akal", "Lidah dan perbuatan", "Ilmu dan harta", "Solat dan zakat"], a: 1, e: "Lidah (penjelasan & penyaksian) dan perbuatan (mengikut ajaran baginda)." },
    { q: "Menganggap Nabi Muhammad SAW hanya untuk bangsa Arab bercanggah dengan syarat syahadah kedua kerana…", o: ["Baginda diutus untuk seluruh umat manusia (Saba': 28)", "Baginda tidak berbangsa Arab", "Al-Quran bukan dalam bahasa Arab", "Ia tidak bercanggah"], a: 0, e: "Rasulullah SAW diutus kepada seluruh manusia." },
    { q: "Tuntutan syahadah melaksanakan amar makruf nahi mungkar berdalilkan surah…", o: ["Ali 'Imran: 110", "An-Nisa': 80", "At-Tin: 7-8", "Al-Ma'idah: 55"], a: 0, e: "“Kamu adalah sebaik-baik umat… menyuruh yang makruf dan mencegah yang mungkar” (Ali 'Imran: 110)." },
    { q: "Contoh perkara yang membatalkan syahadah dari kategori PERKATAAN ialah…", o: ["Meyakini alam qadim", "Menyembah berhala", "Menghina hukum Islam sebagai lapuk", "Murtad kepada agama lain"], a: 2, e: "Menghina hukum Islam dengan kata-kata termasuk pembatal dari sudut perkataan." },
    { q: "🩺 Seorang doktor memalsukan laporan perubatan untuk membantu tuntutan insurans rakannya. Perbuatan ini paling jelas bercanggah dengan…", o: ["Konsep syahadah sebagai kesaksian yang benar selari lidah, hati dan fakta", "Rukun Islam ketiga", "Tauhid Asma' wa Sifat", "Konsep qada' dan qadar"], a: 0, e: "Laporan perubatan ialah kesaksian; memalsukannya ialah kesaksian dusta." }
  ]
});

/* ============================ MODUL 3ii ============================ */
window.MODULES.push({
  id: "m3ii",
  no: "3ii",
  title: "Iman",
  subtitle: "Enam rukun yang menghidupkan jiwa",
  icon: "💡",
  color: "#b45309",
  objectives: [
    "Menghayati pengertian rukun Iman dan kaitannya dalam kehidupan.",
    "Memahami rukun Iman sebagai asas kehidupan dan amalan.",
    "Menjadikan iman dorongan untuk terus berjihad di jalan Allah SWT."
  ],
  sections: [
    {
      title: "Muqaddimah: Hadis Jibril",
      blocks: [
        { type: "story", title: "Lelaki berpakaian putih", html: "Umar r.a. menceritakan: ketika para sahabat duduk bersama Rasulullah SAW, muncul seorang lelaki berpakaian sangat putih, berambut sangat hitam, tiada tanda musafir dan tiada siapa mengenalinya. Dia duduk menghadap baginda, lututnya bertemu lutut baginda, lalu bertanya tentang Islam, Iman dan Ihsan. Selepas dia pergi, Nabi SAW memberitahu: itulah <b>Jibril</b> yang datang mengajar agama. (HR Muslim — Hadis 2, al-Arba'in an-Nawawiyyah)" },
        { type: "tabs", items: [
          { t: "Islam", b: "Bersyahadah, mendirikan solat, menunaikan zakat, berpuasa Ramadan dan mengerjakan haji bagi yang mampu." },
          { t: "Iman", b: "Beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya, hari akhirat dan qada' serta qadar — baik dan buruknya." },
          { t: "Ihsan", b: "Beribadah kepada Allah seolah-olah engkau melihat-Nya; jika engkau tidak melihat-Nya, sesungguhnya Dia melihatmu." }
        ]}
      ]
    },
    {
      title: "Pengertian Iman",
      blocks: [
        { type: "flip", items: [
          { f: "❤️ Hati", b: "<b>Tasdiq</b> — membenarkan dan beri'tiqad dengan hati." },
          { f: "🗣️ Lidah", b: "<b>Ikrar</b> — melafazkan dengan lidah." },
          { f: "🤲 Anggota", b: "<b>Amal</b> — membuktikan dengan perbuatan." }
        ]},
        { type: "ayat", text: "Maka demi Tuhanmu, mereka tidak beriman sehingga mereka menjadikan engkau hakim dalam perkara yang mereka perselisihkan, kemudian mereka tidak merasa keberatan dalam hati terhadap keputusanmu dan mereka menerima sepenuhnya.", src: "Surah an-Nisa': 65" }
      ]
    },
    {
      title: "Beriman kepada Allah",
      blocks: [
        { type: "p", html: "I'tiqad yang pasti bahawa Allah yang menjadikan segala sesuatu, satu-satunya yang berhak disembah, bersifat sempurna dan suci daripada kekurangan." },
        { type: "ayat", text: "Tidakkah engkau melihat bahawa Allah menurunkan hujan dari langit, lalu Kami keluarkan dengannya buah-buahan yang berlainan warnanya… Sesungguhnya yang takut kepada Allah di antara hamba-hamba-Nya hanyalah ulama (orang berilmu).", src: "Surah Fatir: 27-28" },
        { type: "acc", items: [
          { t: "Kata-kata saintis & ahli falsafah", b: "<b>Descartes</b>: perasaan kekurangan diri membuktikan wujud Zat yang sempurna.<br><b>Isaac Newton</b>: “Tidak masuk akal undang-undang alam ini berlaku secara kebetulan.”<br>Semakin luas ilmu, semakin banyak dalil kewujudan Pencipta." },
          { t: "Kesan beriman kepada Allah", b: "<ul><li>Melahirkan insan yang ikhlas, jujur, berani berkorban.</li><li>Menghalang daripada maksiat — “Tidak berzina penzina ketika dia berzina dalam keadaan beriman…”</li><li>Ketenangan jiwa — “Sesiapa beriman kepada Allah, Dia memberi petunjuk ke hatinya” (at-Taghabun: 11).</li><li>Pemikiran yang positif dan merdeka.</li></ul>" }
        ]}
      ]
    },
    {
      title: "Beriman kepada Malaikat",
      blocks: [
        { type: "p", html: "Yakin bahawa Allah menjadikan makhluk ghaib yang tidak dapat dilihat dengan mata kasar. Malaikat dijadikan daripada <b>cahaya</b>, sentiasa taat dan tidak pernah derhaka (at-Tahrim: 6)." },
        { type: "sort", prompt: "Padankan tugas malaikat dengan dalilnya:", buckets: ["Wahyu", "Mencabut nyawa", "Mencatat amalan"], items: [
          { t: "“Allah memilih utusan daripada malaikat dan manusia” (al-Hajj: 75)", b: 0 },
          { t: "Mengambil nyawa orang yang baik (an-Nahl: 32)", b: 1 },
          { t: "“Yang mulia lagi mencatat… mengetahui apa yang kamu kerjakan” (al-Infitar: 10-12)", b: 2 }
        ]},
        { type: "tip", html: "Tugas lain: tentera Allah yang membantu orang beriman (al-Anfal: 12), memikul 'Arasy. <b>Kesan:</b> berhati-hati daripada maksiat kerana setiap amalan dicatat." }
      ]
    },
    {
      title: "Beriman kepada Kitab",
      blocks: [
        { type: "acc", items: [
          { t: "Peranan al-Quran", b: "Membenarkan kitab terdahulu (al-Ma'idah: 48); mentashih penyelewengan (al-Ma'idah: 15); menyempurnakan ajaran terdahulu; petunjuk bagi orang bertakwa (al-Baqarah: 2)." },
          { t: "Kandungan al-Quran", b: "Aqidah, ibadah, kisah umat terdahulu, dan isyarat ilmu pengetahuan yang merintis penyelidikan." },
          { t: "Keistimewaan", b: "Membacanya ibadah berpahala; kitab penutup; mukjizat terbesar Nabi SAW." },
          { t: "Ciri mukjizat", b: "Berita ghaib yang benar (cth: kemenangan Rom selepas dikalahkan Parsi); isyarat ilmu yang semakin terbukti; tidak jemu dibaca; <b>terpelihara</b> — “Sesungguhnya Kami menurunkan az-Zikr dan Kamilah yang memeliharanya” (al-Hijr: 9); bahasanya masih hidup dan dipertuturkan." }
        ]}
      ]
    },
    {
      title: "Beriman kepada Rasul",
      blocks: [
        { type: "table", head: ["Tugas Rasul", "Dalil"], rows: [
          ["Membebaskan manusia daripada menyembah makhluk", "al-Anbiya': 25"],
          ["Menyeru menyembah Allah dan menjauhi taghut", "an-Nahl: 36"],
          ["Menunjukkan jalan kebaikan dan menegakkan keadilan", "al-Hadid: 25"],
          ["Menyampaikan khabar gembira dan amaran supaya tiada alasan bagi manusia", "an-Nisa': 165"]
        ]},
        { type: "tip", html: "<b>Kesan:</b> menjadikan Nabi SAW suri teladan unggul; ibadah tepat seperti yang ditunjukkan baginda tanpa bid'ah; bersedia untuk akhirat." }
      ]
    },
    {
      title: "Beriman kepada Hari Akhirat",
      blocks: [
        { type: "p", html: "Ketik setiap peringkat untuk melihat penerangan perjalanan menuju akhirat:" },
        { type: "timeline", items: [
          { t: "Alam Barzakh", b: "Alam kubur — penantian selepas kematian." },
          { t: "Tiupan sangkakala", b: "Tiupan pertama mematikan semua makhluk; tiupan kedua membangkitkan semuanya (al-Mukminun: 101)." },
          { t: "Hari Kebangkitan", b: "Harta dan anak tidak berguna (asy-Syu'ara': 88); ada wajah putih berseri dan hitam legam (Ali 'Imran: 106-107)." },
          { t: "Hisab & Syafaat 'Uzma", b: "Perhitungan amal. Syafaat terbesar Nabi Muhammad SAW untuk menyegerakan hisab." },
          { t: "Mizan", b: "Neraca yang paling adil — berat timbangan kebaikan, beruntunglah dia (al-A'raf: 8-9)." },
          { t: "Kitab amalan", b: "Diterima dengan tangan kanan (baik) atau tangan kiri (buruk)." },
          { t: "Haud", b: "Telaga Nabi untuk memberi minum umatnya selepas hisab." },
          { t: "Sirat", b: "Jambatan lebih halus daripada rambut dan lebih tajam daripada pedang di atas neraka." },
          { t: "Syurga / Neraka", b: "Tempat kekal — balasan iman dan amal (an-Nisa': 56-57)." }
        ]},
        { type: "tip", html: "<b>Kesan:</b> sentiasa memikirkan kesudahan, membuat persediaan, menambah takwa, yakin keadilan Allah yang sempurna." }
      ]
    },
    {
      title: "Beriman kepada Qada' & Qadar",
      blocks: [
        { type: "split", left: { t: "QADAR", s: "Ketetapan azali", b: "Ketetapan Allah sejak azali bagi semua makhluk. <br><b>Contoh:</b> api bersifat membakar — ditetapkan sejak azali." }, right: { t: "QADA'", s: "Pelaksanaan", b: "Pelaksanaan ketetapan itu pada makhluk. <br><b>Contoh:</b> api didekatkan dengan kertas lalu kertas terbakar." } },
        { type: "acc", items: [
          { t: "Kepentingan beriman kepada qada' & qadar", b: "<ul><li>Keteguhan azam dan tawakal selepas berusaha.</li><li>Aktif berusaha kerana tidak mengetahui takdir.</li><li>Tidak takbur ketika berjaya.</li><li>Bersyukur ketika nikmat; tidak putus asa ketika musibah.</li><li>Jiwa tenang, cekal dan berani — ajal dan rezeki di tangan Allah.</li></ul>" }
        ]}
      ]
    },
    {
      title: "🩺 Info Perubatan",
      med: true,
      blocks: [
        { type: "med", title: "Ihsan = standard klinikal tertinggi", html: "Ihsan — “beribadah seolah-olah engkau melihat-Nya” — ialah asas <b>profesionalisme</b>: melakukan pemeriksaan penuh, mencuci tangan dengan betul dan mendokumentasi dengan jujur walaupun tiada konsultan yang memerhati. Kualiti sebenar seorang doktor terserlah ketika tiada siapa melihat." },
        { type: "med", title: "Embriologi & ayat-ayat Allah", html: "Surah al-Mu'minun: 12-14 menggambarkan peringkat kejadian manusia: <i>nutfah</i> (titisan), <i>'alaqah</i> (sesuatu yang melekat), <i>mudghah</i> (seketul daging seperti dikunyah), kemudian tulang dibalut daging. Ramai penulis Muslim melihat keselarian dengan embriologi moden (blastosista yang berimplantasi, somit pada minggu ke-4). Bagi pelajar perubatan, kuliah embriologi boleh menjadi saat tadabbur — dengan tetap jujur secara saintifik dan tidak berlebihan dalam membuat dakwaan." },
        { type: "med", title: "Malaikat pencatat & dokumentasi", html: "Malaikat mencatat setiap amalan tanpa tertinggal. Dalam perubatan, prinsipnya: <b>“If it isn't documented, it wasn't done.”</b> Rekod klinikal yang tepat, jujur dan lengkap ialah amanah — dan cerminan kesedaran bahawa amalan kita juga dicatat di sisi Allah." },
        { type: "med", title: "Qada' & qadar dalam menyampaikan berita buruk", html: "Ketika menyampaikan diagnosis berat (cth: protokol <b>SPIKES</b>), doktor Muslim boleh membantu pesakit melihat ujian sebagai takdir yang mengandungi hikmah: <i>“Tiada sesuatu musibah yang menimpa seorang Muslim — keletihan, kesakitan, kesedihan… sehinggalah duri yang mencucuknya — melainkan Allah menghapuskan dengannya dosa-dosanya.”</i> (HR al-Bukhari). Namun iman kepada takdir <b>tidak</b> bermaksud menolak rawatan — usaha (ikhtiar) ialah sebahagian daripada takdir." },
        { type: "check", case: true, q: "Kes: Pesakit diabetes enggan mengambil insulin kerana berkata, “Kalau Allah takdirkan saya sihat, saya akan sihat.” Respons yang paling tepat?",
          o: ["Setuju kerana itu iman kepada qadar", "Jelaskan bahawa beriman kepada qadar menuntut ikhtiar; rawatan ialah sebahagian daripada usaha yang diperintahkan, kemudian bertawakal", "Abaikan pesakit", "Beritahu bahawa takdir tidak wujud"], a: 1,
          e: "Iman kepada qada' dan qadar melahirkan insan yang aktif berusaha kemudian bertawakal, bukan pasif. Nabi SAW memerintahkan: “Berubatlah, wahai hamba-hamba Allah.”" }
      ]
    }
  ],
  quiz: [
    { q: "Dalam hadis Jibril, Ihsan ditakrifkan sebagai…", o: ["Mengerjakan rukun Islam yang lima", "Beribadah kepada Allah seolah-olah engkau melihat-Nya", "Beriman kepada enam rukun iman", "Bersedekah kepada fakir miskin"], a: 1, e: "Ihsan: beribadah seolah-olah melihat Allah; jika tidak melihat-Nya, Dia melihatmu." },
    { q: "Iman yang sempurna merangkumi…", o: ["Tasdiq hati sahaja", "Ikrar lidah sahaja", "Tasdiq dengan hati, ikrar dengan lidah dan amal dengan anggota", "Amal sahaja"], a: 2, e: "Iman = tasdiq + ikrar + amal." },
    { q: "Menurut hadis, malaikat dijadikan daripada…", o: ["Api", "Tanah", "Cahaya", "Air"], a: 2, e: "Malaikat daripada cahaya; jin daripada percikan api." },
    { q: "Kesan beriman kepada malaikat yang disebut dalam modul ialah…", o: ["Berhati-hati daripada maksiat kerana amalan dicatat", "Boleh meminta pertolongan malaikat secara terus", "Tidak perlu beramal", "Takut kepada makhluk ghaib"], a: 0, e: "Kesedaran bahawa malaikat mencatat amalan menanam sikap berhati-hati." },
    { q: "Jaminan Allah memelihara al-Quran terdapat dalam surah…", o: ["Al-Hijr: 9", "Al-Baqarah: 2", "Al-Ma'idah: 48", "Fatir: 28"], a: 0, e: "“Sesungguhnya Kami yang menurunkan az-Zikr dan Kamilah yang memeliharanya” (al-Hijr: 9)." },
    { q: "Antara keistimewaan al-Quran berbanding kitab lain ialah…", o: ["Diturunkan sekaligus", "Membacanya merupakan ibadah yang berpahala", "Hanya untuk bangsa Arab", "Boleh diubah mengikut zaman"], a: 1, e: "Membaca al-Quran ialah ibadah; ia kitab penutup dan mukjizat terbesar." },
    { q: "Tugas Rasul menyeru manusia menyembah Allah dan menjauhi taghut berdalilkan…", o: ["An-Nahl: 36", "Al-Hadid: 25", "An-Nisa': 165", "Al-Anbiya': 25"], a: 0, e: "“Sembahlah Allah dan jauhilah taghut” (an-Nahl: 36)." },
    { q: "Telaga Nabi SAW yang memberi minum umatnya selepas hisab dinamakan…", o: ["Mizan", "Sirat", "Haud", "Kauthar al-Barzakh"], a: 2, e: "Haud — telaga para nabi untuk umat mereka." },
    { q: "Api yang bersifat membakar sejak azali merupakan contoh…", o: ["Qada'", "Qadar", "Mukjizat", "Sunnatullah yang boleh berubah"], a: 1, e: "Qadar = ketetapan azali; terbakarnya kertas = qada' (pelaksanaan)." },
    { q: "🩺 Seorang pelajar perubatan memeriksa pesakit dengan teliti dan mencuci tangan mengikut prosedur walaupun tiada pensyarah memerhati. Ini paling tepat menggambarkan…", o: ["Islam", "Ihsan", "Ijma'", "Ithar"], a: 1, e: "Ihsan — beramal seolah-olah melihat Allah, dan sedar Allah sentiasa melihat kita." }
  ]
});
