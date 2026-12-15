/* Kandungan e-Module Smart Circle 1 — Bahagian 3 (Modul 5, 6) */
window.MODULES = window.MODULES || [];

/* ============================ MODUL 5 ============================ */
window.MODULES.push({
  id: "m5",
  no: "5",
  title: "Ibadah & Syariat dalam Islam",
  subtitle: "Seluruh hidup sebagai pengabdian",
  icon: "🤲",
  color: "#0369a1",
  objectives: [
    "Memahami konsep ibadah dalam Islam: ibadah umum dan ibadah khusus.",
    "Memahami syarat-syarat kesempurnaan ibadah.",
    "Memberi kefahaman tentang kesan kesempurnaan ibadah kepada kehidupan."
  ],
  sections: [
    {
      title: "Muqaddimah: Golongan yang Sentiasa Menang",
      blocks: [
        { type: "hadith", text: "Sentiasa ada di kalangan umatku satu golongan yang berjaya (dalam perjuangan mereka), sehinggalah datang ketetapan Allah, dan mereka tetap berjaya.", src: "HR al-Bukhari, daripada al-Mughirah bin Syu'bah r.a." },
        { type: "tip", html: "Walaupun umat Islam diuji sepanjang sejarah — Musyrikin, Tatar, kejatuhan Andalus, penjajahan — masih ada golongan yang bersungguh mempelajari dan memperjuangkan agama. Jadilah sebahagian daripada golongan itu." }
      ]
    },
    {
      title: "Pengertian Ibadah",
      blocks: [
        { type: "tabs", items: [
          { t: "Bahasa", b: "Merendah diri, tunduk, patuh dan taat. (Abul A'la al-Maududi, <i>Asas-asas Islam</i>)" },
          { t: "Istilah", b: "Taat, tunduk dan merendah diri kepada Allah — <b>pengabdian diri sepenuhnya</b> kepada Allah SWT." },
          { t: "Bukan…", b: "Ibadah dalam Islam <b>bukan</b> mengasingkan diri (asketisme), <b>tidak</b> terbatas di tempat tertentu dan <b>tidak</b> memerlukan perantaraan orang tertentu." }
        ]},
        { type: "ayat", text: "Wahai orang-orang yang beriman, makanlah daripada rezeki yang baik yang Kami berikan kepada kamu, dan bersyukurlah kepada Allah jika benar kamu hanya menyembah-Nya.", src: "Surah al-Baqarah: 172" }
      ]
    },
    {
      title: "Aqidah → Ibadah",
      blocks: [
        { type: "timeline", items: [
          { t: "Aqidah yang kukuh", b: "Asas segala-galanya." },
          { t: "Hidup untuk beribadah", b: "“Tidak Aku ciptakan jin dan manusia melainkan untuk beribadah kepada-Ku.” (adz-Dzariyat: 56)" },
          { t: "Menolak ketaatan kepada selain Allah", b: "“Sembahlah Allah dan jauhilah taghut.” (an-Nahl: 36)" },
          { t: "Membina kehidupan", b: "Menyusun kehidupan dunia menurut peraturan Allah." }
        ]}
      ]
    },
    {
      title: "Ruang Lingkup: Khusus & Umum",
      blocks: [
        { type: "p", html: "Islam menjadikan seluruh kegiatan manusia sebagai ibadah apabila diniatkan ikhlas kerana Allah dan dilakukan menurut syariat (al-Baqarah: 177; at-Taubah: 120-121; al-Mulk: 2)." },
        { type: "split", left: { t: "IBADAH KHUSUS", s: "Tauqifiyyah", b: "Rukun Islam — solat, puasa, zakat, haji — dan amalan khusus seperti tilawah al-Quran dan zikir. Dilaksanakan <b>tepat</b> seperti ditunjukkan Rasulullah SAW, tidak boleh ditambah atau dikurang." }, right: { t: "IBADAH UMUM", s: "Seluas kehidupan", b: "Segala amalan lain yang dilakukan semata-mata untuk mencari keredhaan Allah — belajar, bekerja, berkeluarga, membantu masyarakat." } },
        { type: "sort", prompt: "Asingkan amalan berikut:", buckets: ["Ibadah khusus", "Ibadah umum"], items: [
          { t: "Solat fardu Subuh", b: 0 },
          { t: "Menyapu sampah di masjid dengan niat kerana Allah", b: 1 },
          { t: "Berpuasa Ramadan", b: 0 },
          { t: "Mengulang kaji anatomi dengan niat berkhidmat kepada ummah", b: 1 },
          { t: "Membaca al-Quran", b: 0 },
          { t: "Menderma darah", b: 1 }
        ]}
      ]
    },
    {
      title: "Syarat Amalan Menjadi Ibadah",
      blocks: [
        { type: "p", html: "Menurut Dr. Yusuf al-Qaradawi (<i>Ibadah dalam Islam</i>), sesuatu amalan mendapat status ibadah apabila:" },
        { type: "list", ordered: true, items: [
          "Dilakukan dengan <b>niat yang baik</b> kerana Allah.",
          "<b>Selari dengan hukum Islam</b> dan tidak bercanggah dengannya.",
          "Dilakukan dengan <b>sebaik-baiknya</b> — “Allah suka apabila seseorang melakukan sesuatu kerja, dia melakukannya dengan bersungguh-sungguh (itqan).”",
          "Sentiasa menurut batas syarak — <b>tidak menzalimi, khianat, menipu atau merampas hak</b> orang lain.",
          "<b>Tidak mencuaikan ibadah khusus</b> seperti solat dan zakat."
        ]},
        { type: "check", q: "Ali bekerja keras di kedai sehingga sering meninggalkan solat Asar. Adakah kerjanya dikira ibadah?", o: ["Ya, kerana mencari rezeki halal", "Tidak sempurna, kerana dia mencuaikan ibadah khusus", "Ya, kerana niatnya baik", "Tidak, kerana bekerja bukan ibadah"], a: 1, e: "Syarat ke-5: ibadah umum tidak boleh mencuaikan ibadah khusus." }
      ]
    },
    {
      title: "Salah Faham & Kepentingan Ibadah",
      blocks: [
        { type: "acc", items: [
          { t: "Salah faham 1", b: "Ibadah hanya solat, puasa, zakat dan haji." },
          { t: "Salah faham 2", b: "Mengaku beribadah kepada Allah tetapi tindak-tanduk menunjukkan pengabdian kepada selain Allah." },
          { t: "Salah faham 3", b: "Ibadah tiada kaitan dengan urusan masyarakat, politik dan pemerintahan." }
        ]},
        { type: "flip", items: [
          { f: "Solat", b: "“Sesungguhnya solat mencegah daripada perbuatan keji dan mungkar.” (al-'Ankabut: 45)" },
          { f: "Zakat", b: "Mengembangkan daya kerja yang tinggi — bekerja untuk memberi, bukan menimbun." },
          { f: "Puasa", b: "Melahirkan <b>takwa</b> — ikhlas, tahan diri, mengutamakan umat." },
          { f: "Haji", b: "Mengukuhkan <b>kesatuan umat</b> — tunjang kekuatan ummah." }
        ]},
        { type: "checklist", key: "m5-challenge", items: [
          "Minggu 1: Solat fardu di awal waktu",
          "Minggu 2: Puasa sunat Isnin & Khamis",
          "Minggu 3: Tilawah 1 muka surat al-Quran setiap hari",
          "Minggu 4: Satu khidmat masyarakat (cth: derma darah, gotong-royong masjid)"
        ]}
      ]
    },
    {
      title: "🩺 Info Perubatan",
      med: true,
      blocks: [
        { type: "med", title: "Wudhu' & kebersihan tangan", html: "Wudhu' lima kali sehari membiasakan kebersihan tangan, mulut, hidung dan kulit. Dalam hospital, <b>kebersihan tangan</b> (WHO “5 Moments for Hand Hygiene”) ialah intervensi paling berkesan untuk mencegah jangkitan berkaitan penjagaan kesihatan (HAI). Pelajar perubatan Muslim sudah terlatih dengan disiplin ini sejak kecil — jadikan ia ibadah." },
        { type: "med", title: "Puasa: fisiologi & sains", html: "Semasa berpuasa, badan beralih daripada glikogen kepada <b>lipolisis dan ketogenesis</b>. Kajian puasa berselang (intermittent fasting) menunjukkan potensi meningkatkan sensitiviti insulin dan mengurangkan berat badan. Penyelidikan Yoshinori Ohsumi (Nobel 2016) tentang <b>autofagi</b> — proses sel 'membersihkan' komponen rosak — sering dikaitkan dengan puasa, walaupun data manusia masih berkembang. Namun tujuan utama puasa tetap <b>takwa</b>." },
        { type: "med", title: "Ramadan & pesakit diabetes", html: "Doktor Muslim perlu mahir menasihati pesakit diabetes yang ingin berpuasa. Garis panduan <b>IDF-DAR</b> (International Diabetes Federation & DAR International Alliance) mengkategorikan risiko (rendah, sederhana, tinggi) dan menyarankan pelarasan ubat, pemantauan glukosa, dan berbuka segera jika hipoglisemia (<3.9 mmol/L) atau hiperglisemia teruk. Ini gabungan fiqh rukhsah dan perubatan berasaskan bukti." },
        { type: "med", title: "Itqan = kompetensi klinikal", html: "Syarat ibadah ke-3 — melakukan kerja dengan bersungguh-sungguh (itqan) — dalam perubatan bermaksud menguasai kemahiran klinikal, mengikuti garis panduan terkini dan sentiasa belajar (CME). Belajar dengan tekun untuk menjadi doktor yang selamat ialah ibadah umum yang besar pahalanya." },
        { type: "med", title: "Solat ketika bertugas", html: "Syarat ke-5 mengingatkan: kesibukan 'on-call' atau dewan bedah tidak menghalalkan pengabaian solat. Rancang waktu, solat di awal waktu apabila boleh, dan rujuk fatwa berautoriti tentang keringanan bagi petugas kesihatan dalam keadaan darurat." },
        { type: "check", case: true, q: "Kes: Pesakit diabetes jenis 1 yang kerap mengalami hipoglisemia teruk berkeras mahu berpuasa penuh Ramadan. Nasihat yang paling selaras dengan Islam dan perubatan?",
          o: ["Wajib berpuasa kerana puasa rukun Islam", "Dia termasuk kategori berisiko tinggi; Islam memberi rukhsah kepada orang sakit yang mudarat jika berpuasa, jadi dia dinasihatkan tidak berpuasa dan menggantinya mengikut hukum (fidyah/qada')", "Berpuasa tetapi hentikan insulin", "Berpuasa dan abaikan bacaan glukosa"], a: 1,
          e: "Islam tidak menyusahkan (al-Baqarah: 185). Pesakit berisiko tinggi dinasihatkan tidak berpuasa demi memelihara nyawa (hifz an-nafs)." }
      ]
    }
  ],
  quiz: [
    { q: "Menurut al-Maududi, ibadah dari segi bahasa bermaksud…", o: ["Mengasingkan diri daripada dunia", "Merendah diri, tunduk, patuh dan taat", "Solat dan puasa", "Mencari pahala"], a: 1, e: "Ibadah = merendah diri, tunduk, patuh dan taat." },
    { q: "“Tidak Aku ciptakan jin dan manusia melainkan untuk beribadah kepada-Ku” terdapat dalam surah…", o: ["Adz-Dzariyat: 56", "Al-Mulk: 2", "Al-Baqarah: 177", "An-Nahl: 36"], a: 0, e: "Surah adz-Dzariyat ayat 56." },
    { q: "Ibadah khusus bersifat tauqifiyyah bermaksud…", o: ["Boleh diubah mengikut kesesuaian", "Dilaksanakan tepat seperti ditunjukkan Rasulullah SAW tanpa ditambah atau dikurang", "Hanya dilakukan di masjid", "Bersifat pilihan"], a: 1, e: "Tauqifiyyah — terikat dengan panduan Rasulullah SAW." },
    { q: "Yang manakah contoh ibadah UMUM?", o: ["Solat Jumaat", "Puasa Ramadan", "Bekerja mencari rezeki halal dengan niat kerana Allah", "Menunaikan haji"], a: 2, e: "Ibadah umum ialah amalan harian yang diniatkan kerana Allah dan mengikut syariat." },
    { q: "Antara syarat amalan menjadi ibadah menurut al-Qaradawi ialah…", o: ["Dilakukan di hadapan orang ramai", "Tidak mencuaikan ibadah khusus", "Mendapat keuntungan", "Diiktiraf oleh pemerintah"], a: 1, e: "Ibadah umum tidak boleh menyebabkan ibadah khusus diabaikan." },
    { q: "“Sesungguhnya solat mencegah daripada perbuatan keji dan mungkar” — surah…", o: ["Al-'Ankabut: 45", "Al-Baqarah: 45", "Al-Mu'minun: 1", "Taha: 14"], a: 0, e: "Surah al-'Ankabut ayat 45." },
    { q: "Tujuan utama ibadah puasa ialah…", o: ["Menurunkan berat badan", "Melahirkan takwa", "Menjimatkan makanan", "Menguji kesihatan"], a: 1, e: "“…supaya kamu bertakwa” (al-Baqarah: 183)." },
    { q: "Manfaat besar ibadah haji bagi umat Islam ialah…", o: ["Pelancongan", "Memperkukuh kesatuan umat", "Perniagaan", "Menambah gelaran"], a: 1, e: "Haji menghimpunkan umat — tunjang kekuatan dan kesatuan." },
    { q: "Pandangan bahawa ibadah tiada kaitan dengan politik dan masyarakat ialah…", o: ["Pandangan yang betul", "Salah faham terhadap pengertian ibadah", "Pandangan majoriti ulama", "Ijma' ulama"], a: 1, e: "Ruang lingkup ibadah merangkumi seluruh kehidupan." },
    { q: "🩺 Seorang pelajar perubatan mengulang kaji farmakologi dengan tekun supaya kelak dapat merawat pesakit dengan selamat, dengan niat kerana Allah. Ini adalah…", o: ["Bukan ibadah kerana bukan solat", "Ibadah umum yang memenuhi syarat niat dan itqan", "Ibadah khusus", "Riya'"], a: 1, e: "Niat ikhlas + itqan + tidak cuai ibadah khusus = ibadah umum." }
  ]
});

/* ============================ MODUL 6 ============================ */
window.MODULES.push({
  id: "m6",
  no: "6",
  title: "Akhlak Islamiyyah",
  subtitle: "Cermin iman dalam tingkah laku",
  icon: "🌸",
  color: "#be185d",
  objectives: [
    "Memahami pengertian akhlak menurut Islam dan perbezaannya dengan moral.",
    "Mengetahui ciri-ciri 'ibadurrahman serta mengaitkannya dalam kehidupan.",
    "Menghuraikan kepentingan berakhlak dengan akhlak Islam."
  ],
  sections: [
    {
      title: "Muqaddimah: Islam Terbina atas Lima",
      blocks: [
        { type: "hadith", text: "Islam terbina atas lima perkara: bersaksi bahawa tiada Tuhan melainkan Allah dan Muhammad itu Rasul Allah, mendirikan solat, menunaikan zakat, mengerjakan haji ke Baitullah dan berpuasa pada bulan Ramadan.", src: "HR al-Bukhari dan Muslim, daripada Abdullah ibn Umar r.a." },
        { type: "pillars" },
        { type: "acc", items: [
          { t: "Kedudukan seseorang terhadap rukun Islam", b: "<ul><li>Menerima sepenuhnya → <b>sempurna iman</b>.</li><li>Menolak semuanya → <b>kafir</b>.</li><li>Mengingkari salah satu → bukan Muslim (ijma').</li><li>Menerima tetapi malas melakukannya (selain syahadah) → <b>fasiq</b>.</li><li>Melakukan dan mengaku secara pura-pura → <b>munafiq</b>.</li></ul>" },
          { t: "Matlamat setiap ibadah", b: "<b>Syahadah</b> — syarat diterima amalan lain. <b>Solat</b> — penghubung hamba dengan Tuhan; pertama dihisab. <b>Zakat</b> — menyuburkan harta dan menyucikan diri. <b>Haji</b> — wajib disegerakan bagi yang mampu; haji mabrur sebaik-baik jihad. <b>Puasa</b> — mengekang syahwat, meninggikan darjat." }
        ]}
      ]
    },
    {
      title: "Pengertian Akhlak",
      blocks: [
        { type: "tabs", items: [
          { t: "Bahasa", b: "Daripada perkataan Arab <b>al-khuluq</b> — tabiat, kelakuan, perangai, tingkah laku, maruah dan adab kebiasaan." },
          { t: "Istilah (al-Ghazali)", b: "Suatu keadaan yang <b>sebati di dalam diri</b> yang melahirkan tingkah laku secara <b>spontan</b> tanpa perlu merenung dan berfikir." },
          { t: "Kesimpulan", b: "Nilai atau sifat yang sebati dalam diri dan menjadi neraca bagi menentukan baik atau buruk sesuatu perbuatan, seterusnya menentukan sama ada mahu melakukannya atau tidak." }
        ]},
        { type: "table", head: ["Aspek", "Asas penilaian"], rows: [
          ["Akhlak", "Al-Quran dan as-Sunnah"],
          ["Moral", "Adat kebiasaan masyarakat"],
          ["Etika", "Pertimbangan akal fikiran"]
        ]},
        { type: "tip", html: "<b>Persamaan:</b> ketiga-tiganya menentukan nilai perbuatan manusia sebagai baik atau buruk. <b>Kesyumulan akhlak Islam:</b> merangkumi semua aspek tingkah laku dan berpaksikan aqidah." },
        { type: "sort", prompt: "Kenal pasti asas penilaian:", buckets: ["Akhlak", "Moral", "Etika"], items: [
          { t: "“Rasulullah SAW melarang perbuatan ini, maka saya tinggalkan.”", b: 0 },
          { t: "“Dalam budaya kita, tak manis buat begitu.”", b: 1 },
          { t: "“Secara logik, perbuatan ini merugikan semua pihak.”", b: 2 }
        ]}
      ]
    },
    {
      title: "Ruang Lingkup & Pembentukan Akhlak",
      blocks: [
        { type: "grid", items: ["Akhlak kepada Allah", "Akhlak kepada Rasulullah", "Akhlak kepada ibu bapa", "Akhlak kepada diri", "Akhlak kepada keluarga", "Akhlak kepada masyarakat", "Akhlak kepada alam & haiwan"] },
        { type: "p", html: "<b>Cara membentuk akhlak mulia:</b>" },
        { type: "acc", items: [
          { t: "Berilmu", b: "Mengetahui akhlak terpuji dan keji; membandingkan diri dengan akhlak Islam." },
          { t: "Menyedari kepentingan akhlak", b: "Akhlak ialah cermin individu Muslim; daya tarikan Islam bergantung pada akhlak penganutnya." },
          { t: "Memantapkan aqidah", b: "Akhlak buruk tanda lemahnya iman kerana akhlak berkait rapat dengan iman dan takwa." },
          { t: "Bergaul dengan orang baik", b: "Para salaf berpesan agar tidak bersahabat dengan ahli maksiat kerana pengaruhnya." },
          { t: "Berlapang dada menerima nasihat", b: "Umar r.a.: “Semoga Allah merahmati orang yang menunjukkan kepadaku kelemahanku.”" }
        ]}
      ]
    },
    {
      title: "Mahmudah vs Mazmumah",
      blocks: [
        { type: "sort", prompt: "Asingkan sifat terpuji (mahmudah) dan tercela (mazmumah):", buckets: ["Mahmudah", "Mazmumah"], items: [
          { t: "Sabar", b: 0 }, { t: "Riya'", b: 1 }, { t: "Syukur", b: 0 }, { t: "Hasad (dengki)", b: 1 },
          { t: "Khauf (takut kemurkaan Allah)", b: 0 }, { t: "Takabbur", b: 1 }, { t: "Raja' (mengharap rahmat Allah)", b: 0 }, { t: "Tergesa-gesa", b: 1 }
        ]},
        { type: "hadith", text: "Sesungguhnya aku diutuskan untuk menyempurnakan akhlak yang mulia.", src: "HR Ahmad dan al-Baihaqi" },
        { type: "tip", html: "Ditanya: “Apakah agama?” Baginda menjawab: “Akhlak yang baik.” Dan: “Demi Allah, tidak beriman… orang yang jirannya tidak aman daripada kejahatannya.” — akhlak buruk bertentangan dengan iman." }
      ]
    },
    {
      title: "10 Akhlak Daripada al-Quran & Sunnah",
      blocks: [
        { type: "p", html: "Ketik setiap kad untuk mengenali akhlak para pendakwah:" },
        { type: "flip", items: [
          { f: "Benar (Sidq)", b: "Benar terhadap Allah, risalah, manusia dan diri sendiri. “Bertakwalah kepada Allah dan bersamalah dengan orang yang benar.” (at-Taubah: 119)" },
          { f: "Sabar", b: "Sabar dalam taat, meninggalkan maksiat dan menghadapi bala (al-Baqarah: 45). Bukan sabar kerana kalah atau berdiam ketika maruah agama dicerobohi." },
          { f: "Rahmah", b: "Belas kasihan kepada manusia — tidak cepat kecewa dengan penolakan (at-Taubah: 128)." },
          { f: "Tawadhu'", b: "Rendah diri dengan semua orang. “Sesiapa merendah diri kerana Allah, Allah mengangkat darjatnya.” Tidak masuk syurga orang yang ada takabbur sebesar zarah." },
          { f: "Tunai janji", b: "“Penuhilah janji, sesungguhnya janji itu akan dipertanggungjawabkan.” (al-Isra': 34). Mungkir janji tanda munafik." },
          { f: "Tidak dengki", b: "Hasad memakan kebaikan seperti api memakan kayu kering. Rawatannya: ilmu tentang mudaratnya, sedar ia membatalkan amal dan dimurkai Allah." },
          { f: "Pemaaf", b: "Menahan marah dan memaafkan (Ali 'Imran: 134). Kisah Da'thur yang memeluk Islam kerana kemaafan Nabi SAW." },
          { f: "Ithar", b: "Mengutamakan orang lain walaupun diri memerlukan — sifat kaum Ansar (al-Hasyr: 9)." },
          { f: "Amanah", b: "Amanah harta, amanah bercakap, amanah menyampaikan (tabligh) (an-Nisa': 58)." },
          { f: "Zuhud", b: "“Zuhudlah terhadap dunia, nescaya Allah mencintaimu.” (HR Ibn Majah). Dunia di tangan, bukan di hati." }
        ]},
        { type: "story", title: "Kisah Da'thur", html: "Ketika Nabi SAW berehat di bawah pohon, Da'thur menghunus pedang: <i>“Siapa yang dapat menahan pedangku daripada memenggal lehermu?”</i> Baginda menjawab dengan tenang: <i>“Allah.”</i> Pedang terjatuh. Nabi SAW mengambilnya lalu bertanya: <i>“Sekarang siapa yang dapat membelamu daripadaku?”</i> — <i>“Tiada seorang pun.”</i> Baginda memaafkannya. Da'thur memeluk Islam dan berkata kepada kaumnya: <i>“Aku baru pulang daripada menemui manusia yang terbaik budi pekertinya.”</i>" }
      ]
    },
    {
      title: "🩺 Info Perubatan",
      med: true,
      blocks: [
        { type: "med", title: "Akhlak Islam & 4 prinsip bioetika", html: "<ul><li><b>Autonomi</b> ↔ <i>sidq</i> & amanah: persetujuan termaklum (informed consent) yang jujur.</li><li><b>Beneficence</b> (berbuat baik) ↔ <i>ihsan & rahmah</i>.</li><li><b>Non-maleficence</b> (tidak memudaratkan) ↔ kaedah fiqh <i>“la darar wa la dirar”</i> (tiada mudarat dan tidak memudaratkan).</li><li><b>Justice</b> ↔ <i>'adl</i>: layanan sama rata tanpa mengira status.</li></ul>Bezanya, akhlak Islam berpaksikan wahyu dan akhirat, bukan akal semata-mata (etika)." },
        { type: "med", title: "Amanah = kerahsiaan pesakit", html: "Menjaga rahsia pesakit ialah <b>amanah</b> dan selari dengan hadis “sesiapa menutup aib seorang Muslim, Allah menutup aibnya di dunia dan akhirat”. Elakkan berkongsi gambar atau cerita pesakit di media sosial walaupun tanpa nama." },
        { type: "med", title: "Sabar, rahmah & empati klinikal", html: "Kajian menunjukkan empati doktor dikaitkan dengan kepatuhan rawatan dan hasil klinikal yang lebih baik (cth: kawalan HbA1c yang lebih baik pada pesakit diabetes). Rahmah dan sabar bukan sekadar nilai — ia memberi kesan klinikal." },
        { type: "med", title: "Tawadhu' & keselamatan pesakit", html: "Takabbur dalam hierarki perubatan boleh menyebabkan junior takut bersuara apabila melihat kesilapan. Budaya <b>tawadhu'</b> dan sikap Umar r.a. — “rahmatilah orang yang menunjukkan kelemahanku” — ialah asas budaya keselamatan (safety culture), mesyuarat M&M dan pembelajaran daripada kesilapan." },
        { type: "med", title: "Hasad dalam persekitaran kompetitif", html: "Persaingan markah dan jawatan boleh menyuburkan hasad. Ingat: hasad memakan kebaikan seperti api memakan kayu kering. Gantikan dengan <i>ghibtah</i> (cemburu yang positif — ingin berjaya tanpa mahu nikmat orang lain hilang) dan saling membantu." },
        { type: "check", case: true, q: "Kes: Semasa ward round, anda (pelajar) perasan dos ubat yang ditulis oleh pegawai perubatan kanan kelihatan 10 kali ganda lebih tinggi. Tindakan yang paling selaras dengan akhlak Islam dan keselamatan pesakit?",
          o: ["Diam kerana takut dianggap biadap", "Ketawakan kesilapan itu di hadapan pesakit", "Bertanya dengan sopan dan peribadi untuk pengesahan dos — amanah terhadap pesakit didahulukan, dengan adab dan tawadhu'", "Hebahkan di media sosial"], a: 2,
          e: "Amanah dan nasihat dengan adab: suarakan kebimbangan secara hormat. Ini menjaga nyawa pesakit dan maruah rakan sekerja." }
      ]
    }
  ],
  quiz: [
    { q: "Hadis “Islam terbina atas lima perkara” diriwayatkan daripada…", o: ["Abdullah ibn Umar r.a.", "Abu Hurairah r.a.", "Aisyah r.a.", "Mu'az bin Jabal r.a."], a: 0, e: "Daripada Abu Abdul Rahman Abdullah ibn Umar ibn al-Khattab r.a." },
    { q: "Perkataan 'akhlak' berasal daripada perkataan Arab…", o: ["Al-Khalq", "Al-Khuluq", "Al-Khalil", "Al-Akh"], a: 1, e: "Al-khuluq — tabiat, perangai, tingkah laku." },
    { q: "Menurut Imam al-Ghazali, akhlak ialah…", o: ["Peraturan masyarakat", "Keadaan yang sebati dalam diri yang melahirkan tingkah laku secara spontan tanpa perlu berfikir", "Undang-undang negara", "Perbuatan yang dirancang"], a: 1, e: "Definisi Imam al-Ghazali." },
    { q: "Etika menilai perbuatan manusia berdasarkan…", o: ["Al-Quran dan as-Sunnah", "Adat masyarakat", "Pertimbangan akal fikiran", "Arahan pemerintah"], a: 2, e: "Akhlak → wahyu; moral → adat; etika → akal." },
    { q: "Seseorang yang menerima rukun Islam tetapi malas melaksanakannya (selain syahadah) dihukum…", o: ["Kafir", "Munafiq", "Fasiq", "Murtad"], a: 2, e: "Menerima tetapi malas melaksanakan → fasiq." },
    { q: "Yang manakah sifat MAZMUMAH?", o: ["Raja'", "Khauf", "Riya'", "Syukur"], a: 2, e: "Riya' ialah sifat tercela." },
    { q: "Sifat mengutamakan keperluan orang lain walaupun diri sendiri memerlukan, seperti kaum Ansar, dinamakan…", o: ["Zuhud", "Ithar", "Qana'ah", "Tawadhu'"], a: 1, e: "Ithar — al-Hasyr: 9." },
    { q: "Kisah Da'thur yang memeluk Islam paling jelas menggambarkan akhlak…", o: ["Zuhud", "Pemaaf", "Amanah", "Tunai janji"], a: 1, e: "Nabi SAW memaafkan Da'thur walaupun dia cuba membunuh baginda." },
    { q: "Mungkir janji dalam hadis disebut sebagai tanda…", o: ["Orang fasiq", "Orang munafik", "Orang zalim", "Orang jahil"], a: 1, e: "Tanda munafik ada tiga: bercakap bohong, mungkir janji, khianat amanah." },
    { q: "🩺 Seorang doktor berkongsi gambar luka pesakit di media sosial untuk 'content' tanpa izin. Akhlak yang paling jelas dilanggar ialah…", o: ["Zuhud", "Amanah (menjaga rahsia dan aib pesakit)", "Ithar", "Raja'"], a: 1, e: "Kerahsiaan pesakit ialah amanah; menutup aib saudara dijanjikan Allah menutup aib kita." }
  ]
});
