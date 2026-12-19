import type { ArticleCategory, InquiryPayload, ServiceItem } from '../types';

export type Language = 'id' | 'en';

export const CATEGORY_LABELS: Record<Language, Record<ArticleCategory | 'Semua', string>> = {
  id: {
    Semua: 'Semua',
    'Pijat Tradisional': 'Pijat Tradisional',
    'Refleksologi & Terapi': 'Refleksologi & Terapi',
    'Kesehatan & Relaksasi': 'Kesehatan & Relaksasi',
    'Tips & Gaya Hidup': 'Tips & Gaya Hidup',
    'Berita & Industri': 'Berita & Industri',
  },
  en: {
    Semua: 'All',
    'Pijat Tradisional': 'Traditional Massage',
    'Refleksologi & Terapi': 'Reflexology & Therapy',
    'Kesehatan & Relaksasi': 'Health & Relaxation',
    'Tips & Gaya Hidup': 'Tips & Lifestyle',
    'Berita & Industri': 'News & Industry',
  },
};

export const SERVICE_TRANSLATIONS_EN: Record<
  string,
  { name: string; shortDesc: string; durationLabel: string; inclusions: string[] }
> = {
  'full-body-traditional': {
    name: 'Full Body Traditional Massage',
    shortDesc:
      'Complete muscle relaxation using classic Indonesian techniques to ease soreness and support healthy blood circulation.',
    durationLabel: '60 / 90 / 120 min',
    inclusions: ['Natural massage oil', 'Clean SOP-standard towel', 'Adjustable pressure'],
  },
  reflexology: {
    name: 'Foot & Hand Reflexology',
    shortDesc:
      'Targeted pressure-point therapy on the soles and palms to stimulate circulation and refresh tired limbs.',
    durationLabel: '60 / 90 min',
    inclusions: ['Herbal reflexology cream', 'Calf & sole focus', 'Light stretching'],
  },
  'massage-scrub': {
    name: 'Massage & Traditional Body Scrub',
    shortDesc:
      'Full-body relaxing massage paired with natural herbal exfoliation for smoother, brighter-looking skin.',
    durationLabel: '90 / 120 min',
    inclusions: ['Full-body massage', 'Hygienic herbal scrub pack', 'Choice of aroma'],
  },
  'aromatherapy-massage': {
    name: 'Aromatherapy Massage',
    shortDesc:
      'Rhythmic gentle strokes paired with lavender, lemongrass, or peppermint essential oils to calm the mind.',
    durationLabel: '60 / 90 / 120 min',
    inclusions: ['Choice of essential oil', 'Soothing flowing technique', 'Optional calm music'],
  },
  'totok-wajah': {
    name: 'Facial Acupressure & Back Relief',
    shortDesc:
      'Precision acupressure around the face, temples, neck, and upper back to relieve tension headaches and eye strain.',
    durationLabel: '60 / 90 min',
    inclusions: ['Gentle facial oil/serum', 'Face, neck & shoulder focus', 'Optional warm compress'],
  },
  'kerokan-relaksasi': {
    name: 'Traditional Scraping & Relaxation',
    shortDesc:
      'Classic Indonesian warming therapy for mild colds and upper-back stiffness using sanitized tools.',
    durationLabel: '60 / 90 min',
    inclusions: ['Sterilized scraping tool', 'Warm balm or oil', 'Back & neck focus'],
  },
  'daily-home-cleaning': {
    name: 'Daily Home Cleaning',
    shortDesc:
      'Everyday house cleaning covering sweeping, mopping, dusting furniture, tidying bedrooms, and bathroom upkeep.',
    durationLabel: '2 / 3 / 4 hrs',
    inclusions: ['Sweep & mop all rooms', 'Furniture surface dusting', 'Bedroom & kitchen tidying'],
  },
  'apartment-kos-cleaning': {
    name: 'Apartment & Boarding Cleaning',
    shortDesc:
      'Compact, efficient packages for studio, 1BR, 2BR, or boarding rooms to keep urban living spaces fresh and tidy.',
    durationLabel: '1.5 / 2 / 3 hrs',
    inclusions: ['Floor & pantry cleaning', 'Bathroom sanitization', 'Trash collection & disposal'],
  },
  'deep-cleaning': {
    name: 'Kitchen & Bathroom Deep Cleaning',
    shortDesc:
      'Intensive removal of stubborn grease, stove stains, and bathroom limescale with surface-safe cleaning solutions.',
    durationLabel: '3 / 4 hrs',
    inclusions: ['Kitchen grease removal', 'Tile grout & toilet scrubbing', 'Faucet & sink disinfection'],
  },
  'office-commercial-cleaning': {
    name: 'Office & Commercial Cleaning',
    shortDesc:
      'Scheduled care for workspaces, meeting rooms, lobbies, and shophouses outside peak business hours.',
    durationLabel: '3 / 4 hrs',
    inclusions: ['Desk & glass partition wipe', 'Carpet vacuum & mopping', 'Pantry & restroom care'],
  },
};

export function localizeService(service: ServiceItem, lang: Language): ServiceItem {
  if (lang === 'id') return service;
  const en = SERVICE_TRANSLATIONS_EN[service.id];
  if (!en) return service;
  return { ...service, ...en };
}

export const UI_COPY = {
  id: {
    nav: {
      services: 'Layanan',
      howItWorks: 'Cara Pesan',
      articles: 'Artikel',
      contact: 'Kontak',
      downloadApp: 'Unduh Aplikasi',
      downloadPlay: 'Unduh di Google Play',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      mainNavLabel: 'Navigasi utama',
      mobileNavLabel: 'Navigasi seluler',
    },
    scrollTop: 'Gulir ke atas',
    hero: {
      eyebrow: 'PT Manason Jaya Mandiri · Pendiri: Doni Manason',
      title: 'Layanan Massage & Cleaning Service Profesional Langsung ke Lokasi Anda',
      p1Prefix:
        'Hadirkan kenyamanan pijat tradisional, refleksologi kaki, lulur rempah, aromaterapi, serta pembersihan harian dan mendalam untuk rumah, apartemen, kos, hingga kantor melalui satu aplikasi resmi ',
      p2Prefix: 'Didukung lebih dari ',
      p2Bold: '1.000+ tenaga kerja Indonesia terpercaya',
      p2Suffix:
        ' dengan kurasi ketat, standar operasional prosedur (SOP) yang higienis, pilihan jenis kelamin terapis sesuai kenyamanan keluarga, serta penawaran tarif transparan sebelum pesanan dikonfirmasi.',
      ctaPrimary: 'Unduh di Google Play',
      ctaSecondary: 'Baca Artikel Wellness',
      trust1: 'Mitra terverifikasi & terlatih',
      trust2: 'Tentukan lokasi terdekat via GPS',
      trust3: 'Gett Massage & Gett Cleaning',
      openPlayStore: 'Buka Play Store',
      playStoreSubtitle: 'net.gettlife.app · Google Play Store',
      metrics: [
        {
          value: '1.000+',
          label: 'Tenaga kerja terpercaya',
          detail: 'Mitra terapis & cleaner terkurasi se-Indonesia',
        },
        {
          value: '2 Layanan',
          label: 'Satu aplikasi terpadu',
          detail: 'Gett Massage & Gett Cleaning siap panggil',
        },
        {
          value: 'Artikel Wellness',
          label: 'Edukasi kesehatan',
          detail: 'Panduan massage, refleksologi & gaya hidup sehat',
        },
        {
          value: '1 Kota 1 Vendor',
          label: 'Skema kemitraan eksklusif',
          detail: 'Peluang ekspansi bersama PT Manason Jaya Mandiri',
        },
      ],
    },
    services: {
      eyebrow: 'Katalog Layanan Resmi',
      title: 'Pilihan Gett Massage & Gett Cleaning Sesuai Kebutuhan Anda',
      subtitle:
        'Pilih kategori layanan di bawah ini untuk melihat rincian paket, cakupan pekerjaan, durasi ideal, serta simulasi estimasi biaya awal sebelum melanjutkan pemesanan melalui aplikasi Gett Life.',
      tabLabel: 'Pilih pilar layanan',
      startingFrom: 'Mulai dari',
      selectedBtn: 'Sedang Dihitung',
      calcBtn: 'Hitung Estimasi',
      estEyebrow: 'Simulasi Tarif Awal Transparan',
      estTitlePrefix: 'Estimasi Biaya',
      treatmentLabel: 'Jenis Perawatan',
      sessionsLabel: 'Jumlah Sesi / Orang',
      personUnit: 'orang',
      durationLabel: 'Pilih Durasi Sesi',
      minuteUnit: 'menit',
      addOil: 'Minyak aromaterapi pilihan (+Rp20.000/sesi)',
      addCompress: 'Kompres handuk hangat (+Rp15.000/sesi)',
      packageLabel: 'Paket Kebersihan',
      cleanersLabel: 'Jumlah Cleaner',
      cleaner1: '1 petugas cleaner',
      cleaner2: '2 petugas cleaner',
      hoursLabel: 'Estimasi Durasi Pengerjaan',
      hourUnit: 'jam',
      addBathroom: 'Sikat kerak kamar mandi (+Rp45.000)',
      addSupplies: 'Paket cairan pembersih dasar (+Rp25.000)',
      totalLabel: 'Perkiraan Total Biaya',
      totalDisclaimer:
        'Angka di atas adalah estimasi awal. Harga final mengikuti kota, ketersediaan mitra, dan penawaran resmi di aplikasi Gett Life.',
      continueOffer: 'Lanjutkan ke Penawaran',
    },
    how: {
      eyebrow: 'Cara Pesan Praktis',
      title: 'Temukan Layanan di Sekitar Anda dalam Empat Langkah',
      subtitle:
        'Mulai dari memilih pijat tradisional atau pembersihan rumah, menentukan titik peta, hingga menyetujui penawaran mitra terpercaya—semuanya terekam rapi di satu aplikasi.',
      steps: [
        {
          step: '01',
          title: 'Unduh & Pilih Layanan',
          description:
            'Instal aplikasi Gett Life dari Google Play Store, lalu pilih layanan Gett Massage atau Gett Cleaning sesuai kebutuhan Anda hari ini.',
        },
        {
          step: '02',
          title: 'Tentukan Lokasi di Sekitar Anda',
          description:
            'Pasang titik lokasi rumah, apartemen, kos, hotel, atau kantor pada peta interaktif untuk menemukan mitra terdekat secara akurat.',
        },
        {
          step: '03',
          title: 'Lanjutkan ke Penawaran',
          description:
            'Atur paket, durasi, catatan preferensi terapis atau area kebersihan, lalu konfirmasi penawaran tarif yang transparan sebelum layanan dimulai.',
        },
        {
          step: '04',
          title: 'Mitra Datang Sesuai SOP',
          description:
            'Terapis atau petugas kebersihan terverifikasi hadir tepat waktu membawa perlengkapan lengkap sesuai standar operasional PT Manason Jaya Mandiri.',
        },
      ],
      whyEyebrow: 'Standar Layanan & SOP',
      whyTitle: 'Mengapa Keluarga & Kantor Memilih Gett Life',
      whyLink: 'Pasang aplikasi Android gratis',
      standardLabel: 'Standar Gett Life',
      features: [
        {
          number: '01',
          title: '1.000+ Mitra Terkurasi & Terlatih',
          description:
            'Seluruh tenaga kerja Gett Massage dan Gett Cleaning melalui tahap seleksi identitas, pemeriksaan latar belakang, serta pelatihan teknik kerja sesuai SOP perusahaan.',
        },
        {
          number: '02',
          title: 'Peralatan Lengkap & Higienis',
          description:
            'Tidak perlu repot menyiapkan minyak pijat, handuk, maupun perlengkapan dasar kebersihan. Mitra hadir dengan standar kebersihan dan alat kerja yang siap pakai.',
        },
        {
          number: '03',
          title: 'Preferensi Terapis Fleksibel',
          description:
            'Demi kenyamanan seluruh pelanggan keluarga, Anda dapat memilih jenis kelamin terapis, tingkat tekanan pijatan, serta menambahkan catatan khusus langsung dari aplikasi.',
        },
        {
          number: '04',
          title: 'Satu Aplikasi, Dua Dunia',
          description:
            'Hemat ruang ponsel dan waktu pemesanan. Kelola kebutuhan relaksasi tubuh sekaligus kebersihan hunian dari satu riwayat aktivitas di aplikasi Gett Life.',
        },
        {
          number: '05',
          title: 'Tarif Transparan Tanpa Biaya Tersembunyi',
          description:
            'Rincian layanan, durasi, dan penawaran harga ditampilkan jelas sebelum Anda menekan tombol konfirmasi. Aman bagi pengguna rumah tangga maupun operasional bisnis.',
        },
        {
          number: '06',
          title: 'Dikelola Resmi PT Manason Jaya Mandiri',
          description:
            'Didukung badan hukum yang jelas, layanan pelanggan aktif melalui telepon dan WhatsApp, serta jaringan mitra yang terus berkembang ke berbagai kota di Indonesia.',
        },
      ],
    },
    partner: {
      eyebrow: 'PT Manason Jaya Mandiri · Didirikan oleh Doni Manason',
      title: 'Peluang Kemitraan Eksklusif 1 Kota 1 Vendor',
      subtitle:
        'Bangun usaha layanan pijat panggilan dan kebersihan rumah di kota Anda tanpa biaya pengembangan aplikasi dari nol. Gett Life membuka jalur kolaborasi resmi bagi mitra pengelola wilayah maupun tenaga kerja terapis dan cleaner terampil.',
      cta: 'Ajukan Diskusi Kemitraan',
      secondaryLink: 'Lihat aplikasi di Play Store',
      points: [
        {
          title: 'Hak Eksklusif 1 Kota 1 Vendor',
          desc: 'Pengelolaan operasional wilayah secara terarah tanpa tumpang tindih sesama vendor di area kota yang sama.',
        },
        {
          title: 'Dukungan Aplikasi & Teknologi Terpadu',
          desc: 'Langsung memanfaatkan ekosistem aplikasi Gett Life yang sudah aktif di Google Play Store beserta sistem lokasi dan riwayat pesanan.',
        },
        {
          title: 'Kurikulum Pelatihan & SOP Standar',
          desc: 'Panduan lengkap rekrutmen terapis, pelatihan hospitality, etika layanan, hingga standar kebersihan hunian dan komersial.',
        },
        {
          title: 'Peluang Kerja Lokal yang Luas',
          desc: 'Membuka lapangan kerja berkelanjutan bagi terapis pijat tradisional, praktisi refleksologi, dan tenaga kebersihan di daerah Anda.',
        },
      ],
    },
    articlesPreview: {
      eyebrow: 'Pusat Edukasi & Berita Massage',
      title: 'Artikel Kesehatan, Relaksasi & Berita Massage',
      subtitle:
        'Kumpulan panduan praktis seputar pijat tradisional, refleksologi kaki, aromaterapi, hingga tips merawat kebugaran tubuh dan kebersihan hunian bersama Gett Life.',
      cta: 'Lihat Semua Artikel',
      readTime: 'mnt baca',
      readArticle: 'Baca artikel',
    },
    testimonialsFaq: {
      testiEyebrow: 'Pengalaman Pelanggan',
      testiTitle: 'Cerita Nyata Pengguna Gett Massage & Gett Cleaning',
      resultPrefix: 'Hasil: ',
      testimonials: [
        {
          id: 'testi-1',
          name: 'Rendra Pratama',
          role: 'Manajer Operasional',
          city: 'Jakarta Pusat',
          service: 'Pijat Tradisional Full Body (90 menit)',
          quote:
            'Sebelumnya saya selalu harus menembus macet malam hanya untuk mencari tempat pijat setelah kerja lembur. Sejak memakai Gett Life, terapis datang tepat waktu ke apartemen dan pijatannya sangat terarah di bagian pundak yang kaku.',
          outcome: 'Tidur lebih nyenyak dan bahu terasa ringan keesokan paginya.',
        },
        {
          id: 'testi-2',
          name: 'Nadia Kusuma',
          role: 'Pemilik Usaha Katering',
          city: 'Tangerang Selatan',
          service: 'Deep Cleaning Dapur & Daily Cleaning',
          quote:
            'Dapur rumah sering penuh noda minyak setelah produksi akhir pekan. Tim Gett Cleaning bekerja rapi mengikuti checklist, kerak di sekitar kompor bersih tuntas tanpa merusak permukaan meja granit.',
          outcome: 'Hemat 5 jam waktu akhir pekan dan dapur kembali higienis.',
        },
        {
          id: 'testi-3',
          name: 'Budi Santoso',
          role: 'Konsultan Teknologi',
          city: 'Surabaya',
          service: 'Refleksologi Kaki & Totok Wajah',
          quote:
            'Fitur penentuan lokasi dan penawaran di aplikasi Gett Life sangat jelas. Saya bisa memesan refleksologi untuk orang tua di rumah dan memantau riwayat aktivitas layanan langsung dari ponsel.',
          outcome: 'Jadwal terapi keluarga lebih teratur setiap dua minggu sekali.',
        },
      ],
      faqEyebrow: 'Tanya Jawab Umum',
      faqTitle: 'Pertanyaan Seputar Gett Life',
      faqSubtitle:
        'Jawaban ringkas mengenai cara pemesanan, kurasi terapis, peralatan kebersihan, hingga pendaftaran kemitraan 1 Kota 1 Vendor.',
      faqs: [
        {
          id: 'faq-1',
          question: 'Apa itu Gett Life dan siapa pengelolanya?',
          answer:
            'Gett Life adalah platform aplikasi layanan on-demand Indonesia yang dikembangkan dan dikelola oleh PT Manason Jaya Mandiri dan didirikan oleh Doni Manason. Aplikasi ini menggabungkan dua layanan utama, yaitu Gett Massage (pijat dan kebugaran panggilan) serta Gett Cleaning (jasa kebersihan rumah, apartemen, kos, dan kantor) yang didukung 1.000+ mitra terpercaya.',
        },
        {
          id: 'faq-2',
          question: 'Bagaimana cara mengunduh dan memesan di aplikasi Gett Life?',
          answer:
            'Anda dapat mengunduh aplikasi Gett Life secara gratis melalui Google Play Store dengan mencari "Gett Life - Massage & Cleaning" atau menekan tombol Unduh Aplikasi di halaman ini. Setelah masuk, pilih Gett Massage atau Gett Cleaning, tentukan titik lokasi Anda, pilih layanan serta durasi, lalu lanjutkan ke penawaran untuk konfirmasi.',
        },
        {
          id: 'faq-3',
          question: 'Apakah saya bisa memilih jenis kelamin terapis untuk Gett Massage?',
          answer:
            'Ya. Untuk menjamin kenyamanan dan privasi pelanggan, Gett Life menyediakan opsi preferensi terapis (pria atau wanita) serta catatan tambahan mengenai tekanan pijatan maupun area tubuh yang ingin difokuskan.',
        },
        {
          id: 'faq-4',
          question: 'Apakah mitra membawa perlengkapan pijat dan alat kebersihan sendiri?',
          answer:
            'Untuk layanan Gett Massage, mitra terapis hadir membawa minyak pijat pilihan serta perlengkapan dasar higienis sesuai SOP. Untuk Gett Cleaning, mohon periksa rincian paket pada aplikasi karena beberapa layanan menyediakan cairan pembersih dasar dan dapat disesuaikan dengan peralatan yang tersedia di hunian Anda.',
        },
        {
          id: 'faq-5',
          question: 'Bagaimana sistem tarif dan estimasi biaya di website ini?',
          answer:
            'Tarif yang ditampilkan pada kalkulator estimasi website merupakan kisaran awal yang transparan untuk membantu Anda merencanakan anggaran. Harga akhir mengikuti lokasi, ketersediaan mitra, durasi, serta penawaran resmi yang tertera langsung di dalam aplikasi Gett Life sebelum Anda menyetujui pesanan.',
        },
        {
          id: 'faq-6',
          question: 'Bagaimana cara bergabung sebagai mitra terapis atau kemitraan 1 Kota 1 Vendor?',
          answer:
            'PT Manason Jaya Mandiri membuka kesempatan bergabung bagi terapis pijat dan petugas kebersihan berpengalaman, serta peluang kemitraan wilayah eksklusif (1 Kota 1 Vendor) bagi pelaku usaha lokal. Anda dapat mengirim pesan melalui formulir kontak di bagian bawah halaman ini atau menghubungi WhatsApp resmi kami di +62 813 2967 403.',
        },
        {
          id: 'faq-7',
          question: 'Apakah artikel massage di website Gett Life dapat menjadi panduan kesehatan harian?',
          answer:
            'Ya. Seluruh artikel pada halaman Artikel & Berita Gett Life ditulis secara terstruktur membahas teknik pijat tradisional, refleksologi, tips relaksasi, pencegahan pegal akibat kerja, serta perkembangan industri wellness di Indonesia. Namun untuk kondisi medis khusus seperti cedera serius atau penyakit kronis, selalu konsultasikan terlebih dahulu dengan dokter.',
        },
      ],
    },
    seoOverview: {
      eyebrow: 'Panduan Lengkap Layanan Gett Life',
      title:
        'Gett Life – Solusi Pijat Panggilan Profesional (Gett Massage) dan Jasa Kebersihan Rumah, Apartemen, Kos, hingga Kantor (Gett Cleaning) di Indonesia',
      p1: 'Di tengah ritme kehidupan perkotaan yang padat, menjaga kebugaran tubuh dan kebersihan tempat tinggal sering kali tersisih akibat keterbatasan waktu. Gett Life dari PT Manason Jaya Mandiri yang didirikan oleh Doni Manason hadir sebagai jembatan praktis berbasis aplikasi Android yang menghubungkan keluarga serta pelaku usaha Indonesia dengan lebih dari 1.000+ tenaga kerja profesional terpercaya di dua pilar kebutuhan utama: relaksasi tubuh dan perawatan kebersihan ruang.',
      p2: 'Melalui layanan Gett Massage, pengguna dapat memesan beragam terapi panggilan seperti pijat tradisional full body, refleksologi kaki dan tangan, pijat dan lulur rempah Nusantara, pijat aromaterapi, totok wajah dan punggung, hingga kerokan relaksasi higienis. Setiap pelanggan bebas menentukan preferensi jenis kelamin terapis, intensitas tekanan, durasi 60 hingga 120 menit, serta menambahkan catatan khusus agar pengalaman pemulihan di rumah, hotel, atau apartemen berlangsung aman dan nyaman.',
      p3: 'Sementara itu, Gett Cleaning melengkapi kebutuhan rumah tangga modern dengan layanan daily cleaning rumah tinggal, cleaning apartemen dan kos, deep cleaning area dapur serta kamar mandi yang berkerak, hingga pembersihan berkala kantor dan ruang komersial. Mengikuti checklist pengerjaan yang jelas, petugas kebersihan membantu mengembalikan kesegaran hunian sehingga waktu akhir pekan Anda dapat dihabiskan sepenuhnya bersama orang tercinta.',
      p4: 'Selain kemudahan pemesanan langsung melalui aplikasi Gett Life - Massage & Cleaning di Google Play Store, situs resmi ini juga menyediakan rubrik artikel edukasi kesehatan dan berita massage seputar sejarah pijat tradisional Jawa dan Bali, panduan titik refleksologi kaki, tips tidur nyenyak dengan aromaterapi, hingga informasi peluang kemitraan eksklusif 1 Kota 1 Vendor bagi pengusaha lokal di seluruh Indonesia.',
    },
    contact: {
      eyebrow: 'Kontak Resmi',
      title: 'Hubungi Tim Gett Life Indonesia',
      subtitlePrefix:
        'Punya pertanyaan seputar layanan pijat panggilan, jasa kebersihan rumah, pendaftaran terapis, atau peluang kemitraan 1 Kota 1 Vendor? Hubungi ',
      subtitleSuffix: ' melalui kontak resmi berikut atau kirim formulir di samping.',
      phoneLabel: 'Telepon & WhatsApp',
      founderLabel: 'Pendiri Gett Life',
      websiteLabel: 'Situs Resmi',
      formTitle: 'Formulir Pesan & Kemitraan',
      formSubtitle: 'Lengkapi data singkat berikut. Tim kami akan membalas melalui WhatsApp.',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Contoh: Budi Santoso',
      phoneFieldLabel: 'No. Telepon / WhatsApp',
      emailFieldLabel: 'Alamat Email',
      cityLabel: 'Kota / Wilayah',
      cityPlaceholder: 'Jakarta Pusat, Bandung, Surabaya',
      topicLabel: 'Topik Pertanyaan',
      messageLabel: 'Pesan Anda',
      messagePlaceholder:
        'Tuliskan kebutuhan layanan, kota yang diminati untuk kemitraan, atau pertanyaan lainnya...',
      submitBtn: 'Kirim Pesan',
      submittingBtn: 'Mengirim Pesan...',
      submitFallbackError:
        'Koneksi ke server sedang bermasalah. Anda juga dapat menghubungi kami langsung lewat WhatsApp.',
      receiptTitle: 'Pesan Berhasil Terkirim',
      receiptThanks: 'Terima kasih,',
      receiptBody: 'Permintaan Anda terkait',
      receiptRef: 'telah kami terima dengan nomor referensi',
      sendAnother: 'Kirim Pesan Lainnya',
      topics: {
        pemesanan: 'Pertanyaan Layanan & Pemesanan',
        'kemitraan-kota': 'Kemitraan 1 Kota 1 Vendor',
        'daftar-terapis': 'Pendaftaran Mitra Terapis / Cleaner',
        korporasi: 'Kerja Sama Kantor / Korporasi',
      } as Record<InquiryPayload['topic'], string>,
    },
    footer: {
      tagline:
        'PT Manason Jaya Mandiri · Pendiri: Doni Manason. Platform layanan Gett Massage dan Gett Cleaning profesional yang didukung 1.000+ tenaga kerja Indonesia terpercaya.',
      cta: 'Unduh Aplikasi di Google Play',
      navHeading: 'Navigasi',
      navServices: 'Layanan & Estimasi',
      navHow: 'Cara Pesan',
      navArticles: 'Artikel Massage',
      navFaq: 'Tanya Jawab (FAQ)',
      contactHeading: 'Hubungi Kami',
      founderPrefix: 'Pendiri:',
      copyright: 'Hak cipta dilindungi.',
    },
    articlesDir: {
      backHome: 'Kembali ke Beranda',
      eyebrow: 'Direktori Artikel & Berita Gett Life',
      title: 'Artikel Kesehatan, Pijat Tradisional, & Berita Massage Indonesia',
      subtitle:
        'Kumpulan panduan seputar manfaat pijat, refleksologi, lulur rempah, aromaterapi, tips memilih layanan aman, serta perkembangan industri wellness di Indonesia.',
      availableLabel: 'Artikel tersedia',
      searchPlaceholder: 'Cari topik: refleksologi, lulur, insomnia, kemitraan...',
      searchLabel: 'Cari artikel massage',
      clearSearch: 'Hapus kata kunci pencarian',
      showingPrefix: 'Menampilkan',
      showingMid: 'dari',
      showingUnit: 'artikel',
      showingInCat: 'dalam kategori',
      emptyTitle: 'Artikel tidak ditemukan',
      emptyBody: 'Tidak ada artikel yang cocok dengan kata kunci',
      emptyHint: 'Coba kata lain atau tampilkan semua kategori.',
      resetBtn: 'Tampilkan Semua Artikel',
      readMore: 'Baca selengkapnya',
      minShort: 'mnt',
      bannerTitle: 'Siap Merasakan Pijat & Kebersihan Profesional di Rumah?',
      bannerSubtitle:
        'Unduh aplikasi Gett Life di Google Play Store dan temukan mitra Gett Massage serta Gett Cleaning terpercaya di sekitar lokasi Anda.',
      langNote: '',
    },
    articleDetail: {
      home: 'Beranda',
      articles: 'Artikel Massage',
      readTimeUnit: 'menit baca',
      keyTakeaways: 'Ringkasan Poin Penting',
      relatedTopics: 'Topik terkait: ',
      ctaTitle: 'Pesan Terapis Profesional Langsung ke Rumah Anda',
      ctaSubtitle:
        'Nikmati layanan Gett Massage dan Gett Cleaning dengan standar SOP terpercaya lewat aplikasi Android resmi kami.',
      ctaBtn: 'Unduh Aplikasi',
      prev: 'Artikel Sebelumnya',
      next: 'Artikel Berikutnya',
      relatedTitle: 'Artikel Terkait',
      allArticles: 'Semua Artikel',
      langNote: '',
    },
    notFound: {
      title: 'Artikel Tidak Ditemukan',
      body: 'Halaman artikel yang Anda cari tidak tersedia. Jelajahi artikel kesehatan dan berita massage dari Gett Life.',
      btn: 'Lihat Artikel Massage',
    },
  },
  en: {
    nav: {
      services: 'Services',
      howItWorks: 'How It Works',
      articles: 'Articles',
      contact: 'Contact',
      downloadApp: 'Download App',
      downloadPlay: 'Get on Google Play',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      mainNavLabel: 'Main navigation',
      mobileNavLabel: 'Mobile navigation',
    },
    scrollTop: 'Scroll to top',
    hero: {
      eyebrow: 'PT Manason Jaya Mandiri · Founder: Doni Manason',
      title: 'Professional On\u2011Demand Massage & Cleaning Services Delivered to Your Door',
      p1Prefix:
        'Enjoy traditional massage, foot reflexology, herbal body scrub, aromatherapy, plus daily and deep cleaning for homes, apartments, boarding rooms, and offices through the official app ',
      p2Prefix: 'Powered by over ',
      p2Bold: '1,000+ trusted Indonesian professionals',
      p2Suffix:
        ' with thorough vetting, hygienic SOP standards, therapist gender preferences for family comfort, and transparent offers before you confirm your booking.',
      ctaPrimary: 'Get on Google Play',
      ctaSecondary: 'Read Wellness Articles',
      trust1: 'Verified & trained partners',
      trust2: 'Locate nearby pros via GPS',
      trust3: 'Gett Massage & Gett Cleaning',
      openPlayStore: 'Open Play Store',
      playStoreSubtitle: 'net.gettlife.app · Google Play Store',
      metrics: [
        {
          value: '1,000+',
          label: 'Trusted professionals',
          detail: 'Vetted therapists & cleaners across Indonesia',
        },
        {
          value: '2 Services',
          label: 'One unified app',
          detail: 'Gett Massage & Gett Cleaning on demand',
        },
        {
          value: 'Wellness Hub',
          label: 'Health guides',
          detail: 'Massage, reflexology & healthy living tips',
        },
        {
          value: '1 City 1 Vendor',
          label: 'Exclusive partnership',
          detail: 'City expansion with PT Manason Jaya Mandiri',
        },
      ],
    },
    services: {
      eyebrow: 'Official Service Catalog',
      title: 'Choose Gett Massage & Gett Cleaning for Your Needs',
      subtitle:
        'Switch between our two service pillars below to inspect packages, inclusions, ideal durations, and a transparent upfront estimate before confirming in the Gett Life app.',
      tabLabel: 'Select service pillar',
      startingFrom: 'Starting from',
      selectedBtn: 'Selected',
      calcBtn: 'Estimate Price',
      estEyebrow: 'Transparent Starting Estimate',
      estTitlePrefix: 'Cost Estimate:',
      treatmentLabel: 'Treatment Type',
      sessionsLabel: 'Sessions / Guests',
      personUnit: 'guest(s)',
      durationLabel: 'Session Duration',
      minuteUnit: 'min',
      addOil: 'Selected aromatherapy oil (+Rp20,000/session)',
      addCompress: 'Warm towel compress (+Rp15,000/session)',
      packageLabel: 'Cleaning Package',
      cleanersLabel: 'Number of Cleaners',
      cleaner1: '1 cleaner',
      cleaner2: '2 cleaners',
      hoursLabel: 'Estimated Work Duration',
      hourUnit: 'hrs',
      addBathroom: 'Bathroom limescale scrubbing (+Rp45,000)',
      addSupplies: 'Basic cleaning supplies kit (+Rp25,000)',
      totalLabel: 'Estimated Total',
      totalDisclaimer:
        'Rates above are initial estimates. Final pricing depends on your city, partner availability, and the official offer shown inside the Gett Life app.',
      continueOffer: 'Continue to Offer',
    },
    how: {
      eyebrow: 'Simple Booking Flow',
      title: 'Book Trusted Services Nearby in Four Steps',
      subtitle:
        'Pick traditional massage or home cleaning, drop your map pin, and confirm a transparent partner offer—all organized neatly in one app.',
      steps: [
        {
          step: '01',
          title: 'Download & Choose Service',
          description:
            'Install Gett Life from Google Play Store and pick Gett Massage or Gett Cleaning based on what you need today.',
        },
        {
          step: '02',
          title: 'Pin Your Location',
          description:
            'Set your home, apartment, boarding room, hotel, or office on the map to match with nearby partners accurately.',
        },
        {
          step: '03',
          title: 'Continue to Offer',
          description:
            'Select your package, duration, therapist preferences, or cleaning notes, then review the transparent offer before confirming.',
        },
        {
          step: '04',
          title: 'SOP-Standard Arrival',
          description:
            'Verified therapists or cleaners arrive on schedule with essential gear following PT Manason Jaya Mandiri standards.',
        },
      ],
      whyEyebrow: 'Service Standards & SOP',
      whyTitle: 'Why Families & Offices Choose Gett Life',
      whyLink: 'Install the free Android app',
      standardLabel: 'Gett Life Standard',
      features: [
        {
          number: '01',
          title: '1,000+ Vetted & Trained Partners',
          description:
            'Every Gett Massage therapist and Gett Cleaning specialist undergoes ID verification, background screening, and SOP skills training.',
        },
        {
          number: '02',
          title: 'Equipped & Hygienic',
          description:
            'No need to prepare oils, towels, or basic tools. Partners arrive ready to work with clean, sanitized equipment.',
        },
        {
          number: '03',
          title: 'Flexible Therapist Preferences',
          description:
            'For household comfort and privacy, select therapist gender, preferred pressure intensity, and custom focus notes right in the app.',
        },
        {
          number: '04',
          title: 'One App, Two Worlds',
          description:
            'Save phone storage and time by managing personal wellness and home cleaning from a single activity history.',
        },
        {
          number: '05',
          title: 'Transparent Pricing',
          description:
            'Service details, duration, and price offers are shown clearly before confirmation—no hidden charges for homes or businesses.',
        },
        {
          number: '06',
          title: 'Operated by PT Manason Jaya Mandiri',
          description:
            'Backed by a registered Indonesian company, responsive WhatsApp support, and an expanding partner network nationwide.',
        },
      ],
    },
    partner: {
      eyebrow: 'PT Manason Jaya Mandiri · Founded by Doni Manason',
      title: 'Exclusive 1 City 1 Vendor Partnership',
      subtitle:
        'Launch a massage and home cleaning service in your city without building mobile software from scratch. Gett Life welcomes regional vendor partners as well as skilled therapists and cleaners.',
      cta: 'Discuss Partnership',
      secondaryLink: 'View app on Play Store',
      points: [
        {
          title: 'Exclusive 1 City 1 Vendor Rights',
          desc: 'Dedicated city operations without overlapping vendor competition in the same municipality.',
        },
        {
          title: 'Integrated App & Technology',
          desc: 'Operate immediately on the live Gett Life Google Play app with built-in location mapping and order history.',
        },
        {
          title: 'Training Curriculum & SOPs',
          desc: 'Complete onboarding guides covering therapist recruitment, hospitality etiquette, and cleaning checklists.',
        },
        {
          title: 'Sustainable Local Employment',
          desc: 'Create meaningful income opportunities for traditional therapists, reflexologists, and cleaners in your region.',
        },
      ],
    },
    articlesPreview: {
      eyebrow: 'Wellness & Massage Journal',
      title: 'Health, Relaxation & Massage News Articles',
      subtitle:
        'Practical guides covering traditional Indonesian massage, foot reflexology, aromatherapy, wellness habits, and home care tips from Gett Life.',
      cta: 'Browse All Articles',
      readTime: 'min read',
      readArticle: 'Read article',
    },
    testimonialsFaq: {
      testiEyebrow: 'Customer Stories',
      testiTitle: 'Real Experiences with Gett Massage & Gett Cleaning',
      resultPrefix: 'Outcome: ',
      testimonials: [
        {
          id: 'testi-1',
          name: 'Rendra Pratama',
          role: 'Operations Manager',
          city: 'Central Jakarta',
          service: 'Full Body Traditional Massage (90 min)',
          quote:
            'I used to fight late-night traffic just to find a massage parlor after overtime. With Gett Life, the therapist arrives right at my apartment and targets my stiff shoulders with great precision.',
          outcome: 'Deeper sleep and noticeably lighter shoulders the next morning.',
        },
        {
          id: 'testi-2',
          name: 'Nadia Kusuma',
          role: 'Catering Business Owner',
          city: 'South Tangerang',
          service: 'Kitchen Deep Clean & Daily Cleaning',
          quote:
            'My kitchen collects heavy cooking grease after weekend orders. The Gett Cleaning team followed a thorough checklist and removed buildup around the stove without scratching the granite.',
          outcome: 'Saved 5 weekend hours with a fresh, hygienic kitchen.',
        },
        {
          id: 'testi-3',
          name: 'Budi Santoso',
          role: 'Technology Consultant',
          city: 'Surabaya',
          service: 'Foot Reflexology & Facial Acupressure',
          quote:
            'The map pin and upfront offer flow inside Gett Life is super clear. I book regular reflexology sessions for my parents and track every visit straight from my phone.',
          outcome: 'Consistent bi-weekly wellness routine for the whole family.',
        },
      ],
      faqEyebrow: 'Frequently Asked Questions',
      faqTitle: 'Questions About Gett Life',
      faqSubtitle:
        'Quick answers covering bookings, therapist vetting, cleaning tools, and the 1 City 1 Vendor partnership program.',
      faqs: [
        {
          id: 'faq-1',
          question: 'What is Gett Life and who operates it?',
          answer:
            'Gett Life is an Indonesian on-demand service platform operated by PT Manason Jaya Mandiri and founded by Doni Manason. It brings together Gett Massage (on-demand wellness therapy) and Gett Cleaning (home, apartment, boarding room, and office cleaning) supported by 1,000+ trusted partners.',
        },
        {
          id: 'faq-2',
          question: 'How do I download and book on the Gett Life app?',
          answer:
            'Install Gett Life for free on Google Play Store by searching "Gett Life - Massage & Cleaning" or clicking Download App on this page. Select Gett Massage or Gett Cleaning, pin your address, pick your package and duration, then confirm the offer.',
        },
        {
          id: 'faq-3',
          question: 'Can I choose my therapist gender for Gett Massage?',
          answer:
            'Yes. To ensure personal comfort and privacy, Gett Life allows you to specify therapist gender preference, pressure level, and targeted areas inside the booking notes.',
        },
        {
          id: 'faq-4',
          question: 'Do partners bring their own massage and cleaning supplies?',
          answer:
            'Gett Massage therapists bring massage oils and hygienic SOP essentials. For Gett Cleaning, please check package details in the app—basic supplies can be added or coordinated with tools already available at your home.',
        },
        {
          id: 'faq-5',
          question: 'How does the website price estimator work?',
          answer:
            'The calculator provides transparent starting estimates to help plan your budget. Final pricing reflects your city, partner availability, selected duration, and the official offer confirmed inside the Gett Life app.',
        },
        {
          id: 'faq-6',
          question: 'How can I join as a partner or apply for 1 City 1 Vendor?',
          answer:
            'PT Manason Jaya Mandiri welcomes experienced therapists, cleaners, and exclusive city vendor partners across Indonesia. Reach out via the contact form below or message our official WhatsApp at +62 813 2967 403.',
        },
        {
          id: 'faq-7',
          question: 'Can Gett Life wellness articles guide my daily routine?',
          answer:
            'Yes. Our articles cover traditional massage techniques, reflexology, relaxation habits, desk-posture recovery, and industry trends. For serious injuries or chronic conditions, always consult a licensed physician first.',
        },
      ],
    },
    seoOverview: {
      eyebrow: 'Complete Guide to Gett Life',
      title:
        'Gett Life – On-Demand Professional Massage (Gett Massage) and Home, Apartment, Boarding & Office Cleaning (Gett Cleaning) in Indonesia',
      p1: 'In fast-paced urban life, personal recovery and home hygiene often take a back seat to tight schedules. Founded by Doni Manason under PT Manason Jaya Mandiri, Gett Life connects households and businesses across Indonesia with over 1,000+ trusted professionals across two essential pillars: body wellness and space care.',
      p2: 'Through Gett Massage, customers can book full-body traditional massage, foot and hand reflexology, herbal body scrub, aromatherapy, facial acupressure, and hygienic warming therapy. You decide therapist gender preference, pressure intensity, duration from 60 to 120 minutes, and specific focus notes for safe, relaxing care at home, hotels, or apartments.',
      p3: 'Gett Cleaning complements modern living with daily house cleaning, apartment and boarding room packages, deep cleaning for kitchens and bathrooms, and scheduled office upkeep. Guided by structured checklists, cleaners restore order and freshness so your weekends stay dedicated to family and rest.',
      p4: 'Beyond seamless ordering inside the Gett Life - Massage & Cleaning Android app on Google Play Store, this website hosts a rich editorial library covering Javanese and Balinese massage traditions, reflexology points, aromatherapy sleep tips, and insights on the exclusive 1 City 1 Vendor partnership program.',
    },
    contact: {
      eyebrow: 'Official Contact',
      title: 'Contact Gett Life Indonesia',
      subtitlePrefix:
        'Have questions about on-demand massage, home cleaning, therapist registration, or the 1 City 1 Vendor partnership? Reach ',
      subtitleSuffix: ' through the official channels below or send us a message.',
      phoneLabel: 'Phone & WhatsApp',
      founderLabel: 'Founder of Gett Life',
      websiteLabel: 'Official Website',
      formTitle: 'Inquiry & Partnership Form',
      formSubtitle: 'Fill out the brief details below. Our team will respond via WhatsApp.',
      nameLabel: 'Full Name',
      namePlaceholder: 'Example: Budi Santoso',
      phoneFieldLabel: 'Phone / WhatsApp Number',
      emailFieldLabel: 'Email Address',
      cityLabel: 'City / Region',
      cityPlaceholder: 'Central Jakarta, Bandung, Surabaya',
      topicLabel: 'Inquiry Topic',
      messageLabel: 'Your Message',
      messagePlaceholder:
        'Share your service request, preferred city for partnership, or any questions...',
      submitBtn: 'Send Message',
      submittingBtn: 'Sending...',
      submitFallbackError:
        'Unable to reach the server right now. You can also contact us directly on WhatsApp.',
      receiptTitle: 'Message Received',
      receiptThanks: 'Thank you,',
      receiptBody: 'Your inquiry regarding',
      receiptRef: 'has been logged under reference number',
      sendAnother: 'Send Another Message',
      topics: {
        pemesanan: 'Service & Booking Inquiry',
        'kemitraan-kota': '1 City 1 Vendor Partnership',
        'daftar-terapis': 'Therapist / Cleaner Registration',
        korporasi: 'Office / Corporate Collaboration',
      } as Record<InquiryPayload['topic'], string>,
    },
    footer: {
      tagline:
        'PT Manason Jaya Mandiri · Founder: Doni Manason. Professional Gett Massage and Gett Cleaning services supported by 1,000+ trusted Indonesian professionals.',
      cta: 'Get on Google Play',
      navHeading: 'Navigation',
      navServices: 'Services & Estimate',
      navHow: 'How It Works',
      navArticles: 'Massage Articles',
      navFaq: 'FAQ',
      contactHeading: 'Contact',
      founderPrefix: 'Founder:',
      copyright: 'All rights reserved.',
    },
    articlesDir: {
      backHome: 'Back to Home',
      eyebrow: 'Gett Life Articles & News Directory',
      title: 'Health, Traditional Massage & Wellness Articles in Indonesia',
      subtitle:
        'Curated editorial guides on massage benefits, reflexology, herbal scrubs, aromatherapy, safe home-service tips, and Indonesia’s growing wellness industry.',
      availableLabel: 'Articles available',
      searchPlaceholder: 'Search topics: reflexology, scrub, insomnia, partnership...',
      searchLabel: 'Search massage articles',
      clearSearch: 'Clear search query',
      showingPrefix: 'Showing',
      showingMid: 'of',
      showingUnit: 'articles',
      showingInCat: 'in category',
      emptyTitle: 'No articles found',
      emptyBody: 'No articles match the keyword',
      emptyHint: 'Try another keyword or reset to view all categories.',
      resetBtn: 'Show All Articles',
      readMore: 'Read more',
      minShort: 'min',
      bannerTitle: 'Ready for Professional Massage & Cleaning at Home?',
      bannerSubtitle:
        'Download the Gett Life app on Google Play Store and find trusted Gett Massage and Gett Cleaning partners near you.',
      langNote: 'Article body content is published in Bahasa Indonesia.',
    },
    articleDetail: {
      home: 'Home',
      articles: 'Massage Articles',
      readTimeUnit: 'min read',
      keyTakeaways: 'Key Takeaways',
      relatedTopics: 'Related topics: ',
      ctaTitle: 'Book a Professional Therapist Right to Your Home',
      ctaSubtitle:
        'Enjoy Gett Massage and Gett Cleaning under trusted SOP standards through our official Android app.',
      ctaBtn: 'Download App',
      prev: 'Previous Article',
      next: 'Next Article',
      relatedTitle: 'Related Articles',
      allArticles: 'All Articles',
      langNote: 'Note: This article is currently available in Bahasa Indonesia.',
    },
    notFound: {
      title: 'Article Not Found',
      body: 'The requested article page is unavailable. Browse health and massage articles from Gett Life.',
      btn: 'Browse Massage Articles',
    },
  },
};
