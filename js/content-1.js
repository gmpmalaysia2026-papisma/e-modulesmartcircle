/* Kandungan e-Module Smart Circle 1 — Bahagian 1 (Modul 1, 2, 3)
 * Sumber: Nota Usrah Fasa 1 (PDF). Seksyen "Info Perubatan" ialah tambahan
 * untuk pelajar perubatan.
 */
window.MODULES = window.MODULES || [];

/* ============================ MODUL 1 ============================ */
window.MODULES.push({
  id: "m1",
  no: "1",
  title: "Pengenalan Usrah",
  subtitle: "Keluarga yang dibina atas iman dan ukhuwwah",
  icon: "🤝",
  color: "#0f766e",
  objectives: [
    "Memahami pengertian dan konsep usrah yang sebenar.",
    "Menjelaskan keperluan mengikuti usrah dan matlamatnya.",
    "Menghuraikan kepentingan menghayati rukun-rukun usrah dalam kehidupan."
  ],
  sections: [
    {
      title: "Muqaddimah: Hadis Niat",
      blocks: [
        { type: "hadith",
          text: "Sesungguhnya setiap amalan itu bergantung kepada niat, dan bagi setiap orang apa yang dia niatkan. Barangsiapa yang hijrahnya menuju kepada Allah dan Rasul-Nya, maka hijrahnya kepada Allah dan Rasul-Nya. Barangsiapa yang hijrahnya kerana dunia yang mahu dicarinya, atau kerana seorang perempuan yang mahu dikahwininya, maka hijrahnya ke arah perkara yang ditujuinya itu.",
          src: "Hadis 1, al-Arba'in an-Nawawiyyah — riwayat al-Bukhari dan Muslim, daripada Umar ibn al-Khattab r.a." },
        { type: "tip", html: "<b>Sebab hadis ini diucapkan:</b> kisah seorang lelaki yang berhijrah ke Madinah kerana ingin mengahwini <b>Ummu Qais</b>, bukan kerana Allah dan Rasul-Nya." },
        { type: "p", html: "Ketik setiap kad untuk melihat mengapa niat begitu penting:" },
        { type: "flip", items: [
          { f: "Fungsi 1", b: "Niat <b>membezakan ibadat dengan adat</b>. Mandi biasa dan mandi wajib kelihatan sama — niat yang membezakannya." },
          { f: "Fungsi 2", b: "Niat <b>menentukan qasad amal</b> — adakah amal itu untuk Allah atau untuk selain-Nya." },
          { f: "Perkara harus", b: "Perkara harus (makan, minum, bekerja, memberi nafkah) dengan niat baik dikira <b>qurbah</b> (mendekatkan diri kepada Allah) dan diberi pahala." }
        ]},
        { type: "acc", items: [
          { t: "Hukum melafazkan niat dengan kuat (jahr)", b: "Terdapat perbezaan pandangan. Sebahagian ulama berpandangan melafazkan niat dengan kuat tidak thabit dalam al-Quran dan Sunnah. Fuqaha mazhab Syafie pula berpendapat melafazkan niat (secara perlahan) adalah <b>sunat</b> bagi membantu hati. Yang jelas: <b>haram</b> jika menguatkan lafaz niat sehingga mengganggu orang lain yang sedang solat." }
        ]}
      ]
    },
    {
      title: "Sejarah & Pengertian Usrah",
      blocks: [
        { type: "timeline", items: [
          { t: "Permulaan dakwah", b: "Pada zaman Rasulullah SAW, apabila pemeluk Islam meningkat kepada kira-kira 50 orang lelaki dan wanita." },
          { t: "Rumah Arqam bin Abi Arqam", b: "Rasulullah SAW memilih rumah yang terpencil ini sebagai pusat penyampaian ajaran Islam." },
          { t: "Hasil", b: "Hampir 40 orang lagi memeluk Islam. Kebanyakan mereka golongan miskin dan hamba yang tiada tempat dalam masyarakat Quraisy." }
        ]},
        { type: "tabs", items: [
          { t: "Bahasa", b: "Perkataan Arab <b>usrah</b> bermaksud <b>keluarga</b>." },
          { t: "Istilah", b: "<ul><li>Kumpulan individu Muslim yang beriman dengan Allah.</li><li>Berusaha tolong-menolong orang lain untuk memahami dan menghayati Islam.</li><li>Terjalin dengan satu ikatan persaudaraan Islam atas dasar aqidah Islamiyyah.</li><li>Medan tarbiyah yang membentuk generasi yang sanggup hidup dan mati memperjuangkan Islam.</li></ul>" }
        ]},
        { type: "check", q: "Di manakah pusat penyampaian ajaran Islam pada peringkat awal dakwah di Makkah?",
          o: ["Masjid Quba'", "Rumah Arqam bin Abi Arqam", "Gua Hira'", "Rumah Abu Bakar"], a: 1,
          e: "Rasulullah SAW memilih rumah Arqam bin Abi Arqam — inilah 'usrah' pertama dalam sejarah Islam." }
      ]
    },
    {
      title: "Matlamat Usrah",
      blocks: [
        { type: "p", html: "Ketik setiap cabang untuk melihat matlamat usrah:" },
        { type: "hub", center: "MATLAMAT USRAH", items: [
          { t: "Ukhuwwah", b: "Mengukuhkan semangat ukhuwwah Islamiyyah dan bertindak secara berjemaah." },
          { t: "Kefahaman", b: "Meningkatkan dan memantapkan kefahaman tentang ajaran Islam yang syumul." },
          { t: "Penghayatan", b: "Menambahkan penghayatan Islam dan melahirkan rasa tanggungjawab terhadap Islam." },
          { t: "Generasi", b: "Membentuk satu generasi yang benar-benar memahami Islam, beramal dengannya serta bersedia memperjuangkannya." }
        ]}
      ]
    },
    {
      title: "Rukun-rukun Usrah",
      blocks: [
        { type: "p", html: "Tiga rukun usrah — ketik untuk membalikkan kad:" },
        { type: "flip", items: [
          { f: "TA'ARUF", b: "<b>Berkenalan.</b> Faham dan sedar erti ukhuwwah sejati sesama saudara.<br><i>“Sesungguhnya setiap kamu adalah bersaudara, maka damaikanlah hubungan sesama saudara kamu.”</i>" },
          { f: "TAFAHUM", b: "<b>Bersefahaman.</b> Berpegang teguh kepada kebenaran — kerjakan suruhan, tinggalkan larangan-Nya. Saling menasihati kerana Allah.<br><i>“Agama itu nasihat.”</i> — Hadis" },
          { f: "TAKAFUL", b: "<b>Bantu-membantu / memikul beban bersama</b> sehingga tiada yang terbiar. Tunjang iman dan intisari ukhuwwah sejati.<br><i>“Orang mukmin itu adalah cermin bagi saudaranya.”</i>" }
        ]},
        { type: "sort", prompt: "Padankan situasi dengan rukun usrah yang paling tepat:",
          buckets: ["Ta'aruf", "Tafahum", "Takaful"],
          items: [
            { t: "Bertanya khabar keluarga dan latar belakang ahli baharu", b: 0 },
            { t: "Menegur sahabat yang lalai solat dengan lembut", b: 1 },
            { t: "Mengumpul dana untuk ahli yang ditimpa musibah", b: 2 },
            { t: "Mengingati nama dan minat setiap ahli usrah", b: 0 },
            { t: "Berbincang sehingga sepakat tentang kefahaman sesuatu ayat", b: 1 },
            { t: "Menghantar nota kuliah kepada sahabat yang sakit", b: 2 }
          ]}
      ]
    },
    {
      title: "Adab Usrah",
      blocks: [
        { type: "p", html: "Tandakan adab yang sudah anda amalkan. Senarai ini disimpan dalam peranti anda." },
        { type: "checklist", key: "m1-adab", items: [
          "Ikhlaskan niat kerana Allah SWT",
          "Datang tepat waktu dan berwudhu'",
          "Minta izin untuk keluar majlis",
          "Bawa keperluan seperti al-Quran dan alat tulis",
          "Dahului majlis dengan al-Fatihah dan akhiri dengan al-'Asr",
          "Hadir usrah dengan azam untuk mendapat kefahaman",
          "Jangan tinggikan suara serta ketawa berlebihan",
          "Berada dalam keadaan sopan dan berbincang dengan baik",
          "Bersalaman dan bermaafan selesai usrah"
        ]}
      ]
    },
    {
      title: "Ukhuwwah Islamiyyah",
      blocks: [
        { type: "p", html: "Ukhuwwah Islamiyyah ialah persaudaraan dan kasih sayang yang bermatlamatkan <b>mardhatillah</b>. Ia kurniaan Allah yang dilontarkan ke dalam hati hamba-Nya yang ikhlas dan suci." },
        { type: "ayat", text: "Dan Dialah yang menyatukan di antara hati mereka. Kalaulah engkau belanjakan segala yang ada di bumi, nescaya engkau tidak dapat menyatupadukan hati-hati mereka, akan tetapi Allah telah menyatupadukan mereka. Sesungguhnya Dia Maha Kuasa lagi Maha Bijaksana.", src: "Surah al-Anfal: 63" },
        { type: "acc", items: [
          { t: "1. Membawa kepada ketaatan", b: "Teman setia yang soleh mengingatkan apabila kita lalai. Umar r.a.: “Carilah saudara-saudara yang jujur… mereka perhiasan di waktu senang dan bekalan di waktu susah.”" },
          { t: "2. Keperluan jiwa & kerjasama", b: "“Seseorang berjalan bersama saudaranya untuk memenuhi keperluannya lebih utama daripada beriktikaf dua bulan di masjidku ini.” (HR al-Hakim)" },
          { t: "3. Kerjasama kebendaan", b: "“Sesiapa yang melapangkan seorang Muslim daripada satu kesusahan dunia, nescaya Allah melapangkan untuknya satu kesusahan di akhirat… Allah sentiasa menolong hamba selama dia menolong saudaranya.”" },
          { t: "4. Tanggungjawab kemasyarakatan — 6 hak", b: "<ol><li>Beri salam apabila bertemu</li><li>Penuhi jemputannya</li><li>Beri nasihat apabila diminta</li><li>Tasymit apabila dia bersin dan bertahmid</li><li>Ziarah apabila dia sakit</li><li>Iringi jenazahnya apabila dia meninggal</li></ol>(HR Muslim)" },
          { t: "5. Kemesraan & kasih sayang", b: "Jangan putus silaturahim, jangan benci-membenci, jangan hasad. Tidak halal memulaukan saudara lebih tiga hari. Bermanis muka itu sedekah; saling memberi hadiah menyuburkan kasih sayang." },
          { t: "6. Kesetiaan", b: "Sesiapa mempertahankan maruah saudaranya, Allah menjaga wajahnya daripada api neraka (HR Tirmizi). Doa untuk saudara tanpa pengetahuannya diaminkan malaikat (HR Muslim)." }
        ]},
        { type: "p", html: "<b>8 adab persaudaraan menurut Imam al-Ghazali</b> (Ihya' Ulum ad-Din):" },
        { type: "list", ordered: true, items: [
          "Tolong-menolong ketika senang dan susah — “seperti dua tangan, satu membasuh yang lain”.",
          "Membantu hajat saudara sebelum diminta.",
          "Menjaga aibnya dan tidak mencari-cari kesalahannya.",
          "Menyebarkan kebaikannya dan memanggilnya dengan nama yang baik.",
          "Menasihatinya dengan lembut apabila dia lalai.",
          "Mendoakannya semasa hidup dan selepas kematiannya.",
          "Menghormati rakan-rakan dan kaum kerabatnya.",
          "Tidak membebankannya dengan perkara yang menyusahkan."
        ]}
      ]
    },
    {
      title: "🩺 Info Perubatan",
      med: true,
      blocks: [
        { type: "med", title: "Ukhuwwah ialah 'ubat' yang terbukti secara saintifik", html: "Meta-analisis besar (Holt-Lunstad et al., 2010, <i>PLoS Medicine</i>; 148 kajian, >300,000 peserta) mendapati individu dengan hubungan sosial yang kukuh mempunyai kebarangkalian hidup kira-kira <b>50% lebih tinggi</b>. Kesunyian dan pengasingan sosial dikaitkan dengan risiko penyakit kardiovaskular, kemurungan dan kematian awal. Usrah — 'keluarga' kecil yang saling mengambil berat — ialah faktor pelindung (protective factor) yang nyata." },
        { type: "hadith", text: "Perumpamaan orang-orang mukmin dalam kasih sayang dan belas kasihan mereka seperti satu tubuh; apabila satu anggota sakit, seluruh tubuh turut berjaga malam dan demam.", src: "HR al-Bukhari dan Muslim" },
        { type: "med", title: "Analogi fisiologi", html: "Hadis ini menggambarkan <b>tindak balas sistemik</b>: kecederaan setempat mencetuskan sitokin (IL-1, IL-6, TNF-α) yang bertindak pada hipotalamus lalu menyebabkan demam dan gangguan tidur. Begitulah ukhuwwah — kesakitan seorang ahli dirasai oleh seluruh jemaah." },
        { type: "med", title: "Niat & profesionalisme", html: "Dalam perubatan, <b>niat</b> menentukan nilai sesuatu tindakan: prosedur yang sama boleh menjadi rawatan atau penganiayaan bergantung kepada niat dan persetujuan (consent). Belajar anatomi, berjaga malam semasa 'on-call', merawat pesakit — semuanya boleh menjadi ibadah jika diniatkan kerana Allah." },
        { type: "med", title: "Takaful & kesejahteraan pelajar perubatan", html: "Kadar burnout dan kemurungan dalam kalangan pelajar perubatan adalah tinggi (kajian meta melaporkan prevalens simptom kemurungan sekitar 27%). Sokongan rakan sebaya (peer support) — inti rukun <b>takaful</b> — antara strategi yang disarankan untuk mengurangkannya. Usrah boleh menjadi ruang selamat untuk berkongsi beban." },
        { type: "check", case: true, q: "Kes: Rakan usrah anda, pelajar tahun 3, kelihatan murung, kerap ponteng kuliah dan berkata “tak ada gunanya lagi”. Tindakan paling tepat berdasarkan ukhuwwah dan ilmu perubatan?",
          o: ["Biarkan sahaja kerana itu urusan peribadinya", "Tegur dia di hadapan ahli usrah lain supaya dia malu dan berubah", "Dekati secara peribadi, dengar dengan empati, dan bantu dia mendapatkan sokongan profesional (kaunselor/doktor)", "Beritahu dia supaya banyakkan solat sahaja dan semuanya akan selesai"], a: 2,
          e: "Ukhuwwah menuntut kita menjaga aib dan membantu hajat saudara. Kenyataan “tak ada gunanya lagi” boleh jadi tanda risiko kemurungan — dengar dengan empati dan bantu dia mendapatkan bantuan profesional, di samping sokongan rohani." }
      ]
    },
    {
      title: "Kesan Usrah & Muhasabah",
      blocks: [
        { type: "list", items: [
          "Perpecahan kerajaan dan umat Islam berlaku kerana ketiadaan ukhuwwah dan bersekongkol dengan musuh untuk menjauhi Islam.",
          "Kesan menyertai usrah kepada individu dan kumpulan: menghargai persahabatan dan kesanggupan menyumbang untuk Islam."
        ]},
        { type: "reflect", key: "m1-reflect", prompt: "Apakah niat sebenar anda menyertai usrah ini? Tuliskan satu azam yang ingin anda capai dalam Fasa 1." }
      ]
    }
  ],
  quiz: [
    { q: "Hadis “Sesungguhnya setiap amalan itu bergantung kepada niat” diriwayatkan daripada sahabat…", o: ["Abu Hurairah r.a.", "Umar ibn al-Khattab r.a.", "Anas bin Malik r.a.", "Ali bin Abi Talib r.a."], a: 1, e: "Hadis 1 al-Arba'in an-Nawawiyyah diriwayatkan daripada Amirul Mukminin Abu Hafs Umar ibn al-Khattab r.a." },
    { q: "Apakah sebab hadis niat ini diucapkan (sabab al-wurud)?", o: ["Peristiwa Perang Badar", "Kisah hijrah kerana Ummu Qais", "Pembinaan Masjid Nabawi", "Perjanjian Hudaibiyah"], a: 1, e: "Seorang lelaki berhijrah ke Madinah kerana ingin mengahwini Ummu Qais." },
    { q: "Antara fungsi utama niat ialah…", o: ["Membezakan ibadat dengan adat", "Menggantikan amalan yang tertinggal", "Menambah bilangan rakaat", "Menentukan waktu solat"], a: 0, e: "Niat membezakan ibadat daripada adat, dan menentukan qasad amal sama ada untuk Allah atau selain-Nya." },
    { q: "Dari segi bahasa Arab, perkataan 'usrah' bermaksud…", o: ["Kumpulan", "Majlis ilmu", "Keluarga", "Persahabatan"], a: 2, e: "Usrah dari segi bahasa bermaksud keluarga." },
    { q: "Rasulullah SAW menjadikan rumah siapakah sebagai pusat penyampaian Islam pada peringkat awal?", o: ["Arqam bin Abi Arqam", "Abu Bakar as-Siddiq", "Khadijah binti Khuwailid", "Abu Talib"], a: 0, e: "Rumah Arqam bin Abi Arqam yang terpencil dipilih sebagai pusat dakwah." },
    { q: "Rukun usrah 'Ta'aruf' bermaksud…", o: ["Bersefahaman", "Bantu-membantu", "Berkenalan", "Bermusyawarah"], a: 2, e: "Ta'aruf = berkenalan; Tafahum = bersefahaman; Takaful = bantu-membantu." },
    { q: "Hadis “Agama itu nasihat” paling berkait dengan rukun usrah…", o: ["Ta'aruf", "Tafahum", "Takaful", "Tarbiyah"], a: 1, e: "Tafahum — bersefahaman dan saling menasihati kerana Allah." },
    { q: "Menurut hadis riwayat Muslim, berapakah hak seorang Muslim ke atas Muslim yang lain?", o: ["Tiga", "Lima", "Enam", "Lapan"], a: 2, e: "Enam hak: salam, penuhi jemputan, nasihat, tasymit, ziarah ketika sakit, iringi jenazah." },
    { q: "Adab usrah yang betul untuk membuka dan menutup majlis ialah…", o: ["Dimulakan dengan al-Ikhlas dan ditutup dengan an-Nas", "Dimulakan dengan al-Fatihah dan ditutup dengan al-'Asr", "Dimulakan dengan Ayat Kursi dan ditutup dengan al-Fatihah", "Dimulakan dengan selawat sahaja"], a: 1, e: "Adab usrah: dahului majlis dengan al-Fatihah dan akhiri dengan Surah al-'Asr." },
    { q: "🩺 Hadis “orang mukmin seperti satu tubuh… seluruh tubuh berjaga malam dan demam” paling tepat dianalogikan dengan konsep perubatan…", o: ["Tindak balas keradangan sistemik (sitokin → hipotalamus → demam)", "Kesan plasebo", "Rintangan antibiotik", "Imunisasi pasif"], a: 0, e: "Kecederaan setempat mencetuskan sitokin yang menyebabkan demam dan gangguan tidur seluruh badan — seperti kesakitan seorang mukmin dirasai oleh seluruh ummah." }
  ]
});

/* ============================ MODUL 2 ============================ */
window.MODULES.push({
  id: "m2",
  no: "2",
  title: "Islam sebagai Cara Hidup",
  subtitle: "Muslim 24 jam",
  icon: "🕌",
  color: "#1d4ed8",
  objectives: [
    "Mengetahui pengertian Islam dan syariat Islamiyyah.",
    "Menjelaskan ciri-ciri Islam dan keistimewaannya.",
    "Memberi gambaran Islam sebagai sistem cara hidup yang lengkap."
  ],
  sections: [
    {
      title: "Muqaddimah: Golongan Anti-Hadis",
      blocks: [
        { type: "hadith", text: "Hampir tiba suatu masa, seorang lelaki duduk bersandar di atas katilnya, lalu disampaikan kepadanya sebuah hadis daripada hadisku, maka dia berkata: “Pegangan kami dan kamu hanyalah Kitabullah sahaja. Apa yang dihalalkannya kami halalkan, apa yang diharamkannya kami haramkan.” Padahal apa yang diharamkan oleh Rasulullah sama hukumnya dengan apa yang diharamkan oleh Allah.", src: "HR Abu Daud, daripada Miqdam bin Ma'dikarib r.a." },
        { type: "tip", html: "<b>Pengajaran:</b> Al-Quran banyak menerangkan garis panduan umum. Hadislah yang memperincikan, menghuraikan dan menjelaskan yang musykil. Syariat tidak sempurna dengan al-Quran sahaja tanpa Sunnah Nabi SAW." }
      ]
    },
    {
      title: "Pengertian Islam",
      blocks: [
        { type: "tabs", items: [
          { t: "Asal kata", b: "Islam berasal daripada perkataan Arab <b>salima</b> yang bermaksud <b>kesejahteraan</b>." },
          { t: "Bahasa", b: "Taat, menyerah, damai, aman dan tiada kecacatan dari segi zahir dan batin." },
          { t: "Istilah", b: "Penyerahan diri kepada Allah dengan sepenuh keikhlasan hati.<br><i>“Dan siapakah yang lebih baik agamanya daripada orang yang menyerahkan wajahnya kepada Allah, sedang dia berbuat kebaikan dan mengikut agama Ibrahim yang lurus.”</i> (an-Nisa': 125)" }
        ]},
        { type: "list", items: [
          "Islam diturunkan sesuai dengan fitrah semula jadi manusia.",
          "Islam membenci perbuatan yang melampau dan berlebih-lebihan.",
          "Islam menghalalkan yang baik dan mengharamkan yang keji.",
          "Islam yang diredhai melahirkan penyerahan, ketaatan dan reda berhukum dengan Kitab Allah dalam semua urusan hidup."
        ]}
      ]
    },
    {
      title: "Sumber Syariat Islam",
      blocks: [
        { type: "acc", items: [
          { t: "1. Al-Quran", b: "Kalam Allah dalam bahasa Arab yang diturunkan kepada Nabi Muhammad SAW, melemahkan (mukjizat) walaupun dengan satu surah, dipindahkan secara mutawatir, dan membacanya ialah ibadah.<br><br>Nas al-Quran ada yang <b>terang</b> (tidak perlu huraian, cth: pembahagian pusaka an-Nisa': 12) dan ada yang <b>mujmal/umum</b> yang memerlukan huraian hadis (cth: perintah “Dirikanlah solat” dihuraikan oleh hadis “Solatlah sebagaimana kamu melihat aku solat”)." },
          { t: "2. As-Sunnah", b: "Apa yang datang daripada Nabi SAW: <ul><li><b>Qauliyyah</b> — perkataan (cth: “Sesungguhnya amalan itu dengan niat”).</li><li><b>Fi'liyyah</b> — perbuatan (cth: cara solat baginda).</li><li><b>Taqririyyah</b> — pengakuan: baginda melihat/mendengar perbuatan sahabat dan tidak mengingkarinya (cth: sahabat memakan keldai liar).</li></ul>" },
          { t: "3. Ijma'", b: "Persepakatan ulama mujtahidin daripada umat Nabi Muhammad SAW terhadap sesuatu hukum syarak pada sesuatu zaman selepas kewafatan baginda.<br><b>Syarat:</b> mujtahid yang adil; semua sependapat dalam satu zaman; terdapat beberapa mujtahid (bukan seorang); hukum yang diijmakkan ialah hukum syarak; tiada yang menarik balik pendapatnya." },
          { t: "4. Qiyas", b: "Menyamakan hukum perkara yang tiada nas dengan perkara yang ada nas kerana persamaan <b>illah</b>. Contoh: haram memukul ibu bapa diqiyaskan dengan larangan berkata “ah” kepada mereka." }
        ]},
        { type: "p", html: "<b>Aktiviti:</b> Padankan unsur contoh qiyas arak → tuak dengan rukun qiyas." },
        { type: "sort", prompt: "Rukun qiyas:", buckets: ["Asal", "Hukum Asal", "Furu'", "Illah"], items: [
          { t: "Arak (hukumnya sabit dengan al-Quran)", b: 0 },
          { t: "Haram", b: 1 },
          { t: "Tuak (tiada nas khusus)", b: 2 },
          { t: "Sifat memabukkan", b: 3 }
        ]}
      ]
    },
    {
      title: "Tujuan Syariat (Maqasid)",
      blocks: [
        { type: "p", html: "Syariat Islam datang untuk memelihara lima perkara asas. Ketik setiap kad:" },
        { type: "flip", items: [
          { f: "🕋 Agama", b: "Hukuman ke atas murtad untuk menjaga agama Allah daripada dipermainkan (al-Baqarah: 217)." },
          { f: "🧠 Akal", b: "Pengharaman arak dan benda memabukkan. “Arak ialah ibu segala kejahatan.”" },
          { f: "❤️ Nyawa", b: "Hukuman qisas memelihara keselamatan nyawa orang lain dan memberi pengajaran." },
          { f: "💰 Harta", b: "Hukuman ke atas pencuri apabila cukup syarat dan bukti — supaya manusia menghormati hak orang lain." },
          { f: "👪 Keturunan", b: "Pensyariatan perkahwinan dan pengharaman zina (an-Nur: 2) untuk menjaga zuriat dan keturunan." }
        ]},
        { type: "check", q: "Pengharaman arak dan dadah paling utama bertujuan memelihara…", o: ["Harta", "Akal", "Keturunan", "Agama"], a: 1, e: "Benda yang memabukkan merosakkan akal — maka pengharamannya ialah untuk memelihara akal (hifz al-'aql)." }
      ]
    },
    {
      title: "Ciri-ciri Khusus Islam",
      blocks: [
        { type: "acc", items: [
          { t: "Rabbaniyyah", b: "Berasal daripada 'Rabb'. Islam datang daripada Allah; manusia hanya pelaksana. Rabbani dari sudut <b>matlamat</b> (keredhaan Allah) dan dari sudut <b>manhaj & sumber</b> (al-Quran dan as-Sunnah)." },
          { t: "Syumuliyyah", b: "Lengkap, sempurna dan menyeluruh — merangkumi seluruh aspek hidup, dari sekecil-kecil hingga sebesar-besar urusan. Undang-undang Allah mengambil kira akhlak dan menolak konsep “matlamat menghalalkan cara”." },
          { t: "Waqi'iyyah", b: "Realistik — sesuai dengan suasana dan tempat. Cth: menutup aurat wajib di mana-mana, tetapi cara pemakaiannya mengikut suasana setempat." },
          { t: "'Alamiyyah", b: "Universal — untuk semua manusia tanpa mengira warna kulit, bahasa dan geografi (Saba': 28). Rahmatnya meliputi haiwan dan tumbuhan: larangan memusnahkan tanaman ketika perang; “Apabila kamu menyembelih, sembelihlah dengan baik.”" },
          { t: "Inqilabiyyah", b: "Menegakkan Islam di atas keruntuhan jahiliyyah; Islam tidak boleh dicampur aduk dengan unsur jahiliyyah." },
          { t: "Thabat & Murunah", b: "<b>Thabat</b> — tetap pada prinsip dan hukum. <b>Murunah</b> — anjal dalam pelaksanaan. Cth: solat wajib, tetapi boleh jamak/qasar ketika musafir, dan boleh duduk/berbaring ketika sakit." },
          { t: "Adil", b: "“Sekiranya Fatimah binti Muhammad mencuri, nescaya aku potong tangannya.” Umar r.a. menghukum anak Gabenor Mesir yang memukul seorang Qibti." },
          { t: "Mudah, tidak menyusahkan", b: "Solat di mana-mana tempat yang bersih; jamak/qasar bagi musafir; puasa hanya bagi yang mampu — ibu hamil, musafir dan warga tua diberi kelonggaran." },
          { t: "Tiada paksaan", b: "“Tidak ada paksaan dalam agama” (al-Baqarah: 256). Namun alasan ini untuk yang belum menganut Islam — bukan untuk Muslim meninggalkan Islam." }
        ]},
        { type: "sort", prompt: "Kenal pasti ciri Islam bagi setiap contoh:", buckets: ["Thabat & Murunah", "'Alamiyyah", "Syumuliyyah"], items: [
          { t: "Pesakit boleh solat sambil duduk atau berbaring", b: 0 },
          { t: "Islam untuk semua bangsa dan zaman", b: 1 },
          { t: "Islam mengatur ekonomi, politik dan keluarga", b: 2 },
          { t: "Musafir boleh jamak dan qasar solat", b: 0 },
          { t: "Larangan menyeksa haiwan sembelihan", b: 1 },
          { t: "Akhlak diambil kira dalam setiap undang-undang", b: 2 }
        ]}
      ]
    },
    {
      title: "Tasawwur Islam: 12 Aspek Kehidupan",
      blocks: [
        { type: "grid", items: ["Aqidah", "Ibadah", "Syariah", "Akhlak", "Kebudayaan", "Ilmu pengetahuan", "Ekonomi", "Politik", "Dakwah", "Pergaulan (Mu'amalah)", "Jihad", "Sistem kekeluargaan"] },
        { type: "tip", html: "Muslim 24 jam bermakna Islam hadir dalam setiap peranan kita — di dewan kuliah, di wad, di rumah dan di masyarakat." }
      ]
    },
    {
      title: "🩺 Info Perubatan",
      med: true,
      blocks: [
        { type: "med", title: "Maqasid Syariah = rangka etika perubatan Islam", html: "Lima maqasid sering digunakan oleh ulama dan pakar etika perubatan Islam untuk menilai isu klinikal: <ul><li><b>Hifz an-nafs</b> (nyawa) → resusitasi, vaksinasi, keselamatan pesakit.</li><li><b>Hifz al-'aql</b> (akal) → kesihatan mental, pencegahan ketagihan.</li><li><b>Hifz an-nasl</b> (keturunan) → kesihatan ibu dan anak, pencegahan jangkitan seksual.</li><li><b>Hifz al-mal</b> (harta) → kos rawatan yang adil, mengelak pembaziran ujian tidak perlu.</li><li><b>Hifz ad-din</b> (agama) → menghormati keperluan ibadah pesakit.</li></ul>" },
        { type: "med", title: "Hifz al-'aql & farmakologi alkohol", html: "Etanol meningkatkan aktiviti reseptor <b>GABA-A</b> (perencatan) dan menyekat reseptor <b>NMDA</b> glutamat, menjejaskan pertimbangan, ingatan dan koordinasi. Penggunaan kronik boleh menyebabkan kekurangan tiamin dan <b>sindrom Wernicke-Korsakoff</b>, sirosis hati dan pelbagai kanser. Sains moden mengesahkan hikmah “arak ibu segala kejahatan”." },
        { type: "med", title: "Qiyas & dadah", html: "Ulama menggunakan qiyas untuk mengharamkan dadah (cth: metamfetamin, ganja rekreasi) kerana berkongsi <b>illah</b> yang sama dengan arak: memabukkan dan merosakkan akal. Ini contoh bagaimana syariat kekal relevan dengan isu kesihatan baharu." },
        { type: "med", title: "Murunah & pesakit", html: "Ciri <b>thabat & murunah</b> sangat penting dalam wad: pesakit boleh solat duduk/berbaring, bertayammum jika air memudaratkan (cth: luka bakar, pasca pembedahan), dan pesakit kronik boleh tidak berpuasa. Doktor Muslim perlu mampu memberi panduan asas ini kepada pesakit." },
        { type: "check", case: true, q: "Kes: Pesakit pasca pembedahan abdomen di wad bertanya bagaimana dia hendak solat kerana tidak boleh bangun. Ciri Islam manakah yang paling tepat menjawab kebimbangannya?",
          o: ["Inqilabiyyah", "Thabat & Murunah", "Alamiyyah", "Rabbaniyyah"], a: 1,
          e: "Solat tetap wajib (thabat) tetapi pelaksanaannya anjal (murunah) — dia boleh solat secara duduk atau berbaring mengikut kemampuan." }
      ]
    }
  ],
  quiz: [
    { q: "Hadis riwayat Abu Daud dalam muqaddimah modul ini memberi amaran tentang golongan…", o: ["Anti-hadis yang hanya berpegang kepada al-Quran", "Khawarij", "Munafiq di Madinah", "Ahli kitab"], a: 0, e: "Golongan yang menolak hadis sebagai sumber hukum kedua selepas al-Quran." },
    { q: "Perkataan 'Islam' berasal daripada perkataan Arab…", o: ["Salima", "Aslama", "Salam", "Muslim"], a: 0, e: "Islam berasal daripada 'salima' yang bermaksud kesejahteraan." },
    { q: "Sunnah Taqririyyah bermaksud…", o: ["Perkataan Nabi SAW", "Perbuatan Nabi SAW", "Pengakuan Nabi SAW dengan tidak mengingkari perbuatan sahabat", "Sifat fizikal Nabi SAW"], a: 2, e: "Taqririyyah = pengakuan, cth: Nabi SAW tidak mengingkari sahabat yang memakan keldai liar." },
    { q: "Ijma' ialah…", o: ["Pendapat seorang ulama besar", "Persepakatan ulama mujtahidin selepas zaman Nabi SAW terhadap sesuatu hukum syarak", "Undian majoriti masyarakat Islam", "Persamaan illah antara dua perkara"], a: 1, e: "Ijma' memerlukan persepakatan semua ulama mujtahidin dalam satu zaman." },
    { q: "Dalam qiyas arak dengan tuak, 'sifat memabukkan' ialah rukun…", o: ["Asal", "Furu'", "Hukum asal", "Illah"], a: 3, e: "Illah ialah sifat yang menjadi sebab hukum — dalam contoh ini sifat memabukkan." },
    { q: "Pengharaman arak dalam maqasid syariah adalah untuk memelihara…", o: ["Agama", "Nyawa", "Akal", "Harta"], a: 2, e: "Hifz al-'aql — memelihara akal." },
    { q: "Ciri Islam yang bermaksud lengkap, sempurna dan menyeluruh ialah…", o: ["Syumuliyyah", "Waqi'iyyah", "Rabbaniyyah", "Inqilabiyyah"], a: 0, e: "Syumuliyyah meliputi seluruh aspek hidup manusia." },
    { q: "Firman Allah dalam Surah Saba': 28 bahawa Nabi diutus untuk seluruh manusia menunjukkan ciri…", o: ["Rabbaniyyah", "'Alamiyyah", "Thabat", "Inqilabiyyah"], a: 1, e: "'Alamiyyah — Islam universal untuk semua manusia dan tempat." },
    { q: "“Tidak ada paksaan dalam agama” terdapat dalam surah…", o: ["Ali 'Imran: 19", "Al-Baqarah: 256", "Al-Ma'idah: 3", "An-Nisa': 125"], a: 1, e: "Surah al-Baqarah ayat 256." },
    { q: "🩺 Seorang doktor menasihati pesakit dengan luka bakar teruk supaya bertayammum kerana air boleh memudaratkan lukanya. Ini contoh ciri Islam…", o: ["Inqilabiyyah", "Thabat dan Murunah (anjal dalam pelaksanaan)", "Alamiyyah", "Rabbaniyyah dari sudut sumber"], a: 1, e: "Kewajipan bersuci tetap (thabat), tetapi caranya anjal (murunah) apabila ada keuzuran perubatan." }
  ]
});

/* ============================ MODUL 3 ============================ */
window.MODULES.push({
  id: "m3",
  no: "3",
  title: "Aqidah Islamiyyah",
  subtitle: "Akar yang meneguhkan pokok iman",
  icon: "🌳",
  color: "#15803d",
  objectives: [
    "Memahami tasawwur aqidah Islamiyyah.",
    "Memahami kesan aqidah Islamiyyah dalam kehidupan Muslim.",
    "Memahami jenis-jenis syirik dan implikasinya dalam kehidupan Muslim."
  ],
  sections: [
    {
      title: "Muqaddimah: Pesanan di Akhir Zaman",
      blocks: [
        { type: "hadith", text: "Aku berwasiat kepada kamu supaya sentiasa bertakwa kepada Allah, mendengar dan taat walaupun yang memimpin kamu seorang hamba. Sesiapa yang panjang umurnya akan melihat perselisihan yang banyak. Maka berpeganglah dengan sunnahku dan sunnah Khulafa' ar-Rasyidin al-Mahdiyyin, gigitlah ia dengan gigi geraham, dan jauhilah perkara baharu (bid'ah) kerana setiap bid'ah itu sesat.", src: "HR Abu Daud dan Tirmizi, daripada al-'Irbadh bin Sariyah r.a." },
        { type: "hadith", text: "Hampir tiba masanya bangsa-bangsa akan mengerumuni kamu seperti orang lapar mengerumuni hidangan… Kamu ketika itu ramai, tetapi seperti buih di waktu banjir… Allah mencampakkan ke dalam hati kamu penyakit 'wahan'. Ditanya: Apakah wahan? Baginda menjawab: <b>Cinta dunia dan takut mati.</b>", src: "HR Abu Daud, daripada Tsauban r.a." },
        { type: "tip", html: "Umat ramai tetapi lemah kerana aqidah yang rapuh. Ubatnya: kembalikan aqidah sebagai paksi kehidupan." }
      ]
    },
    {
      title: "Analogi Pokok: Aqidah sebagai Akar",
      blocks: [
        { type: "tree" },
        { type: "p", html: "Akar yang lemah memudahkan pokok ditumbangkan. Begitulah aqidah — asas keteguhan Islam dan iman. <b>“Tidak kenal maka tidak cinta”</b>: kenal Allah (ma'rifatullah) melahirkan cinta kepada-Nya." },
        { type: "tip", html: "<b>Analogi percaya vs yakin:</b> Seorang budak di tepi hutan diberitahu ada harimau di dalamnya. Dia <i>percaya</i>, tetapi belum <i>yakin</i>. Aqidah yang benar ialah percaya <b>dan</b> yakin sehingga mempengaruhi tindakan." }
      ]
    },
    {
      title: "Pengertian & Ciri Aqidah",
      blocks: [
        { type: "tabs", items: [
          { t: "Bahasa", b: "Daripada perkataan Arab <b>'aqada</b> (عقد) — <b>ikatan atau simpulan</b>." },
          { t: "Istilah", b: "Kepercayaan yang terikat dan tersimpul kuat dalam jiwa sehingga tidak akan tercerai atau terurai. (Dr. Muhammad Sulaiman Yasin)" },
          { t: "Hakikat", b: "Perjanjian keimanan yang kuat antara manusia dengan Penciptanya. Hanya aqidah Islam yang betul dan benar." }
        ]},
        { type: "flip", items: [
          { f: "Ma'rifatullah", b: "Mengenali <b>Allah</b> — zat, sifat dan nama-nama-Nya." },
          { f: "Ma'rifatur Risalah", b: "Mengenali <b>kerasulan</b> — para rasul dan risalah yang dibawa." },
          { f: "Ma'rifatul Ba'thi", b: "Mengenali <b>hari kebangkitan/kiamat</b> dan alam akhirat." }
        ]},
        { type: "p", html: "<b>Keistimewaan Aqidah Islamiyyah:</b>" },
        { type: "acc", items: [
          { t: "Menyeluruh", b: "Merangkumi unsur jasmani dan rohani; percaya kepada kehidupan selepas mati." },
          { t: "Kekal", b: "Tidak berubah disebabkan perubahan zaman." },
          { t: "Sesuai sepanjang zaman", b: "Relevan untuk setiap generasi dan tempat." },
          { t: "Praktikal", b: "Bersifat aqliah (diterima akal), nafsiah (sebati dalam hati) dan amaliah (menggerakkan amal). Cth: iman kepada hari akhirat menjadi tenaga penggerak untuk menyelamatkan umat." },
          { t: "Penyusun hidup", b: "Aqidah membentuk peribadi, sesuai dengan fitrah, jelas, terang dan sentiasa menerima bukti." }
        ]}
      ]
    },
    {
      title: "Aqidah vs Ideologi",
      blocks: [
        { type: "table", head: ["Aqidah", "Ideologi"], rows: [
          ["Datang daripada Allah", "Ciptaan manusia"],
          ["Sesuai setiap masa dan tempat", "Sentiasa berubah"],
          ["Bersandarkan al-Quran dan as-Sunnah", "Mengikut hawa nafsu manusia"],
          ["Merangkumi seluruh aspek", "Tidak merangkumi seluruh aspek"],
          ["Penyelamat umat", "Hanya menjaga kepentingan pemerintah dan ta'asub perkauman → penindasan"]
        ]},
        { type: "sort", prompt: "Asingkan ciri-ciri berikut:", buckets: ["Aqidah", "Ideologi"], items: [
          { t: "Bersumberkan wahyu", b: 0 },
          { t: "Berubah mengikut kepentingan pemerintah", b: 1 },
          { t: "Merangkumi dunia dan akhirat", b: 0 },
          { t: "Lahir daripada akal dan nafsu manusia", b: 1 }
        ]}
      ]
    },
    {
      title: "Tauhid: Tiga Dimensi",
      blocks: [
        { type: "p", html: "<b>Tauhid</b> (bahasa: mengesakan — وحد). Istilah: beri'tiqad bahawa Allah itu Esa, tiada syirik dan sekutu bagi-Nya. Ketik setiap kad:" },
        { type: "flip", items: [
          { f: "Tauhid Rububiyyah", b: "Allah satu-satunya <b>Pencipta, Pentadbir, Pemilik dan Pemberi rezeki</b> — segala-galanya di bawah pengetahuan dan kebijaksanaan-Nya. (rujuk al-Baqarah: 258-260)" },
          { f: "Tauhid Uluhiyyah", b: "Hanya Allah yang <b>berhak disembah, dicintai, dipatuhi dan dimohon</b>. Menolak segala selain Allah dan menghayati La ilaha illallah." },
          { f: "Tauhid Asma' wa Sifat", b: "Allah bersifat dengan segala <b>sifat kesempurnaan</b>, Maha Suci daripada kekurangan, mempunyai nama-nama yang layak. Sifat-Nya tidak sama dengan makhluk." }
        ]},
        { type: "tip", html: "<b>Pertautan:</b> Mengakui Allah sebagai Pencipta (Rububiyyah) <b>mewajibkan</b> kita menyembah-Nya sahaja (Uluhiyyah), dan mengenali nama serta sifat-Nya (Asma' wa Sifat) menyuburkan cinta dan takut kepada-Nya. Ketiga-tiganya tidak boleh dipisahkan." },
        { type: "check", q: "Seseorang berkata: “Saya percaya Allah yang mencipta alam, tetapi saya rasa tak perlu solat.” Dimensi tauhid manakah yang belum sempurna padanya?", o: ["Rububiyyah", "Uluhiyyah", "Asma' wa Sifat", "Semua sudah sempurna"], a: 1, e: "Dia mengakui Rububiyyah, tetapi Uluhiyyah menuntut ibadah dan ketaatan hanya kepada Allah." }
      ]
    },
    {
      title: "Syirik & Implikasinya",
      blocks: [
        { type: "p", html: "Syirik ialah lawan tauhid — menyekutukan Allah dalam rububiyyah, uluhiyyah atau asma' wa sifat-Nya." },
        { type: "tabs", items: [
          { t: "Syirik Akbar", b: "Syirik besar yang <b>mengeluarkan pelakunya daripada Islam</b>, cth: menyembah selain Allah, berdoa kepada kubur/berhala, meyakini ada kuasa lain yang mentadbir alam setara dengan Allah. Tidak diampunkan jika mati tanpa taubat (an-Nisa': 48)." },
          { t: "Syirik Asghar", b: "Syirik kecil yang tidak mengeluarkan daripada Islam tetapi dosa besar, cth: <b>riya'</b> (beramal untuk dipuji). Nabi SAW menyebut riya' sebagai “syirik kecil” yang paling baginda takuti atas umatnya (HR Ahmad)." },
          { t: "Implikasi", b: "<ul><li>Menghapuskan pahala amalan.</li><li>Jiwa bergantung kepada makhluk — mudah takut, cemas dan diperhambakan.</li><li>Membuka ruang khurafat dan penipuan dalam masyarakat.</li></ul>" }
        ]}
      ]
    },
    {
      title: "Tokoh & Peranan Mahasiswa",
      blocks: [
        { type: "p", html: "<b>Bilal bin Rabah, Ammar bin Yasir dan Sumayyah</b> mempertahankan iman di hadapan pembesar Quraisy — iman terlalu bernilai untuk ditukar dengan dunia." },
        { type: "ayat", text: "Katakanlah: Sesungguhnya solatku, ibadatku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam.", src: "Surah al-An'am: 162" },
        { type: "hub", center: "PERANAN MAHASISWA BERAQIDAH", items: [
          { t: "Kekuatan jiwa", b: "Aqidah memberi raja', tawakal, reda dan sabar — teguh seperti gunung. Jadikan ia sumber kekuatan untuk cemerlang akademik. (al-Qaradawi)" },
          { t: "Amanah", b: "Pemimpin beraqidah sedar kuasa ialah amanah, bukan kemuliaan. Contoh: Khalifah Umar Abdul Aziz." },
          { t: "Persaudaraan", b: "Aqidah melahirkan persaudaraan merentas bangsa. Contoh: Salman al-Farisi (Parsi) dan Suhaib ar-Rumi (Rom)." },
          { t: "Peribadi seimbang", b: "Aqidah menyatukan matlamat hidup dunia dan akhirat." },
          { t: "Berani", b: "Sanggup mempertahankan kebenaran. Contoh: keluarga Yasir." }
        ]}
      ]
    },
    {
      title: "🩺 Info Perubatan",
      med: true,
      blocks: [
        { type: "ayat", text: "Dan apabila aku sakit, maka Dialah yang menyembuhkan aku.", src: "Surah asy-Syu'ara': 80" },
        { type: "med", title: "Rububiyyah: Allah asy-Syafi, doktor sebagai asbab", html: "Tauhid Rububiyyah mengajar bahawa penyembuh hakiki ialah Allah. Doktor, ubat dan pembedahan ialah <b>asbab</b> (sebab) yang wajib diusahakan dengan sebaik mungkin. Nabi SAW bersabda: <i>“Setiap penyakit ada ubatnya. Apabila ubat bertepatan dengan penyakit, ia sembuh dengan izin Allah.”</i> (HR Muslim). Keseimbangan ini menjauhkan doktor daripada takabbur apabila berjaya dan putus asa apabila gagal." },
        { type: "med", title: "Ayat-ayat Rububiyyah dalam tubuh", html: "<b>Homeostasis</b> — suhu badan, pH darah (7.35–7.45), paras glukosa dan tekanan darah dikawal oleh gelung maklum balas yang sangat tepat tanpa kita sedari. Setiap saat, jantung, buah pinggang dan hipotalamus 'ditadbir'. Bagi pelajar perubatan, fisiologi ialah kuliah tentang Tauhid Rububiyyah." },
        { type: "med", title: "Syirik dalam amalan kesihatan", html: "Bergantung kepada tangkal/azimat dengan keyakinan ia memberi kesan dengan sendirinya, atau meyakini bomoh boleh menyembuhkan secara mutlak, bercanggah dengan tauhid. Doktor Muslim perlu menjelaskan dengan hikmah bahawa rawatan berasaskan bukti (evidence-based) dan ruqyah syar'iyyah tidak bertentangan, selagi keyakinan tetap kepada Allah." },
        { type: "med", title: "Aqidah & daya tahan (resilience)", html: "Kajian dalam bidang psikiatri dan onkologi menunjukkan <i>positive religious coping</i> (tawakal, reda, makna dalam ujian) dikaitkan dengan tahap kemurungan yang lebih rendah dan kualiti hidup yang lebih baik dalam kalangan pesakit penyakit kronik." },
        { type: "check", case: true, q: "Kes: Ibu pesakit kanser kanak-kanak enggan kemoterapi kerana mahu bergantung sepenuhnya kepada air jampi seorang bomoh yang mendakwa “pasti sembuh”. Pendekatan aqidah yang tepat bagi doktor Muslim?",
          o: ["Marah dan suruh ibu keluar dari wad", "Bersetuju sahaja kerana itu hak keluarga", "Jelaskan dengan hikmah bahawa Allah yang menyembuhkan, dan rawatan perubatan ialah asbab yang dituntut; doa dan ruqyah syar'iyyah boleh diteruskan bersama rawatan", "Katakan doa tidak berguna dalam perubatan"], a: 2,
          e: "Tauhid Rububiyyah: Allah penyembuh, ubat sebagai asbab. Menolak rawatan berkesan kerana dakwaan 'pasti sembuh' daripada makhluk bercanggah dengan tauhid dan hifz an-nafs." }
      ]
    }
  ],
  quiz: [
    { q: "Dari segi bahasa, perkataan 'aqidah' berasal daripada 'aqada yang bermaksud…", o: ["Kepercayaan", "Ikatan atau simpulan", "Penyerahan", "Pengakuan"], a: 1, e: "'Aqada = ikatan/simpulan — kepercayaan yang tersimpul kuat dalam jiwa." },
    { q: "Penyakit 'wahan' yang disebut dalam hadis Tsauban r.a. ialah…", o: ["Malas dan lalai", "Cinta dunia dan takut mati", "Riya' dan sum'ah", "Hasad dan dengki"], a: 1, e: "Rasulullah SAW menjelaskan wahan sebagai cinta dunia dan takut mati." },
    { q: "Ma'rifatul Ba'thi bermaksud…", o: ["Mengenali Allah", "Mengenali kerasulan", "Mengenali hari kebangkitan/kiamat", "Mengenali malaikat"], a: 2, e: "Ma'rifatul Ba'thi = mengenali hari kebangkitan dan kiamat." },
    { q: "Beri'tiqad bahawa Allah satu-satunya Pencipta, Pentadbir dan Pemberi rezeki ialah Tauhid…", o: ["Uluhiyyah", "Rububiyyah", "Asma' wa Sifat", "Mulkiyyah"], a: 1, e: "Tauhid Rububiyyah." },
    { q: "Tauhid Uluhiyyah menuntut…", o: ["Mengakui Allah sebagai pencipta sahaja", "Hanya Allah yang berhak disembah, dicintai, dipatuhi dan dimohon", "Mengetahui 99 nama Allah", "Menolak ilmu sains"], a: 1, e: "Uluhiyyah = pengesaan Allah dalam ibadah dan ketaatan." },
    { q: "Pernyataan yang tepat tentang Tauhid Asma' wa Sifat ialah…", o: ["Sifat Allah sama seperti sifat makhluk tetapi lebih besar", "Allah bersifat sempurna dan sifat-Nya tidak sama dengan makhluk", "Allah tidak mempunyai nama", "Hanya tujuh sifat Allah yang wajib diketahui"], a: 1, e: "Allah Maha Sempurna dan sifat-Nya tidak menyerupai makhluk." },
    { q: "Perbezaan utama aqidah dengan ideologi ialah…", o: ["Aqidah datang daripada Allah; ideologi ciptaan manusia", "Ideologi lebih menyeluruh", "Aqidah sentiasa berubah", "Ideologi bersandarkan al-Quran"], a: 0, e: "Aqidah bersumberkan wahyu, ideologi lahir daripada akal dan nafsu manusia." },
    { q: "Riya' (beramal untuk dipuji manusia) dikategorikan sebagai…", o: ["Syirik akbar", "Syirik asghar (kecil)", "Bid'ah", "Makruh sahaja"], a: 1, e: "Nabi SAW menyebut riya' sebagai syirik kecil." },
    { q: "Tokoh yang mempertahankan iman di hadapan pembesar Quraisy walaupun diseksa ialah…", o: ["Bilal bin Rabah", "Khalid al-Walid", "Abu Sufyan", "Umar Abdul Aziz"], a: 0, e: "Bilal bin Rabah, Ammar bin Yasir dan Sumayyah." },
    { q: "🩺 Seorang doktor Muslim berjaya merawat pesakit yang kritikal. Sikap yang selaras dengan Tauhid Rububiyyah ialah…", o: ["Berbangga kerana kepakarannya yang menyembuhkan", "Bersyukur kerana Allah yang menyembuhkan, dan rawatannya hanyalah asbab", "Menganggap ubat itu sendiri yang menyembuhkan", "Menganggap ia nasib baik semata-mata"], a: 1, e: "“Apabila aku sakit, Dialah yang menyembuhkan aku” (asy-Syu'ara': 80). Doktor dan ubat ialah asbab." }
  ]
});
