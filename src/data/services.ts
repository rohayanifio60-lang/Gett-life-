import type { FaqItem, ServiceItem, TestimonialItem } from '../types';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=net.gettlife.app';

const ASSET_BASE = (() => {
  const envBase =
    typeof import.meta !== 'undefined'
      ? (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL
      : undefined;
  if (!envBase) return '/';
  return envBase.endsWith('/') ? envBase : `${envBase}/`;
})();

export const CONTACT_INFO = {
  brandName: 'Gett Life',
  fullBrandName: 'Gett Life – Massage & Cleaning',
  companyLegal: 'PT Manason Jaya Mandiri',
  founder: 'Doni Manason',
  phoneDisplay: '+62 813 2967 403',
  phoneHref: 'tel:+628132967403',
  whatsappHref:
    'https://wa.me/628132967403?text=Halo%20Gett%20Life%2C%20saya%20ingin%20bertanya%20mengenai%20layanan%20Massage%20dan%20Cleaning.',
  website: 'https://www.gettlife.net',
  websiteLabel: 'www.gettlife.net',
  logoImage: `${ASSET_BASE}assets/aistudio/IMG_20260822_083640_54c538d8.png`,
  bannerImage: `${ASSET_BASE}assets/aistudio/Screenshot_2026-11-26-01-06-28-55_b5a5c5cb02ca09c784c5d88160e2ec24_37ac589a.jpg`,
};

export const KEY_PROOF_METRICS = [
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
];

export const SERVICE_ITEMS: ServiceItem[] = [
  // GETT MASSAGE
  {
    id: 'full-body-traditional',
    pillar: 'massage',
    number: '01',
    name: 'Pijat Tradisional Full Body',
    shortDesc: 'Relaksasi otot menyeluruh dengan teknik urut klasik Nusantara untuk meredakan pegal dan meningkatkan sirkulasi darah.',
    fullDesc:
      'Terapi pijat seluruh tubuh berdurasi 60 hingga 120 menit menggunakan tekanan sedang sampai kuat sesuai kebutuhan tubuh. Sangat efektif memulihkan ketegangan bahu, punggung, pinggang, dan kaki akibat aktivitas harian.',
    baseDurationMinutes: 60,
    durationLabel: '60 / 90 / 120 menit',
    basePriceIdr: 120000,
    inclusions: ['Minyak pijat alami', 'Handuk bersih standar SOP', 'Penyesuaian tekanan'],
    idealFor: 'Pekerja kantoran, komuter, & kelelahan aktivitas harian',
  },
  {
    id: 'reflexology',
    pillar: 'massage',
    number: '02',
    name: 'Refleksologi Kaki & Tangan',
    shortDesc: 'Stimulasi titik saraf refleksi telapak kaki dan tangan untuk memperlancar peredaran darah serta menyegarkan tubuh.',
    fullDesc:
      'Fokus pada titik-titik meridian di telapak kaki, betis, lengan, dan telapak tangan. Terapi ini membantu mengurangi rasa kesemutan, bengkak ringan setelah berdiri lama, dan memperbaiki kualitas tidur.',
    baseDurationMinutes: 60,
    durationLabel: '60 / 90 menit',
    basePriceIdr: 110000,
    inclusions: ['Krim refleksi herbal', 'Fokus betis & telapak kaki', 'Peregangan ringan'],
    idealFor: 'Pelari, pekerja lapangan, dan pemulihan cepat sore hari',
  },
  {
    id: 'massage-scrub',
    pillar: 'massage',
    number: '03',
    name: 'Pijat & Lulur Tradisional',
    shortDesc: 'Kombinasi pijat relaksasi tubuh penuh dengan eksfoliasi lulur rempah pilihan untuk kulit lebih halus dan cerah.',
    fullDesc:
      'Perpaduan pijat tradisional Indonesia dan perawatan lulur tubuh berbahan alami (bengkoang, kunyit, atau kopi). Mengangkat sel kulit mati sekaligus menjaga kelembapan kulit langsung di kenyamanan rumah Anda.',
    baseDurationMinutes: 90,
    durationLabel: '90 / 120 menit',
    basePriceIdr: 165000,
    inclusions: ['Pijat seluruh tubuh', 'Lulur rempah kemasan higienis', 'Pemilihan aroma'],
    idealFor: 'Perawatan akhir pekan & persiapan acara penting',
  },
  {
    id: 'aromatherapy-massage',
    pillar: 'massage',
    number: '04',
    name: 'Pijat Aromaterapi',
    shortDesc: 'Sentuhan lembut ritmis dengan minyak esensial lavender, sereh, atau peppermint untuk menenangkan pikiran.',
    fullDesc:
      'Dirancang khusus untuk meredakan stres, ketegangan leher, dan sulit tidur. Tekanan lembut yang terukur dipadukan dengan aroma minyak esensial membantu tubuh memasuki fase relaksasi mendalam.',
    baseDurationMinutes: 60,
    durationLabel: '60 / 90 / 120 menit',
    basePriceIdr: 145000,
    inclusions: ['Essential oil pilihan', 'Teknik usapan menenangkan', 'Musik relaksasi opsional'],
    idealFor: 'Insomnia ringan, stres kerja tinggi, dan relaksasi malam',
  },
  {
    id: 'totok-wajah',
    pillar: 'massage',
    number: '05',
    name: 'Totok Wajah & Punggung',
    shortDesc: 'Terapi penekanan titik akupresur wajah, pelipis, leher, dan punggung atas guna meredakan sakit kepala dan mata lelah.',
    fullDesc:
      'Cocok bagi Anda yang bekerja lama di depan layar komputer atau gawai. Stimulasi lembut pada otot wajah dan tengkuk membantu melancarkan aliran oksigen dan memberi sensasi segar alami.',
    baseDurationMinutes: 60,
    durationLabel: '60 / 90 menit',
    basePriceIdr: 125000,
    inclusions: ['Minyak/serum totok lembut', 'Area wajah, leher & pundak', 'Kompres hangat opsional'],
    idealFor: 'Pekerja remote, desainer, & penderita tegang leher',
  },
  {
    id: 'kerokan-relaksasi',
    pillar: 'massage',
    number: '06',
    name: 'Kerokan & Pijat Relaksasi',
    shortDesc: 'Perawatan klasik Indonesia untuk masuk angin, badan meriang, dan kaku punggung dengan teknik higienis dan aman.',
    fullDesc:
      'Menggabungkan pijat pelemas otot dengan teknik kerokan menggunakan alat yang disterilkan serta balsem atau minyak hangat. Membantu tubuh terasa hangat, ringan, dan kembali bertenaga.',
    baseDurationMinutes: 60,
    durationLabel: '60 / 90 menit',
    basePriceIdr: 125000,
    inclusions: ['Alat kerokan steril', 'Minyak hangat / balsem pilihan', 'Fokus punggung & tengkuk'],
    idealFor: 'Badan terasa berat, masuk angin, atau setelah kehujanan',
  },
  // GETT CLEANING
  {
    id: 'daily-home-cleaning',
    pillar: 'cleaning',
    number: '01',
    name: 'Daily Cleaning Rumah',
    shortDesc: 'Pembersihan menyeluruh harian meliputi menyapu, mengepel, mengelap debu furnitur, merapikan kamar, dan toilet.',
    fullDesc:
      'Solusi praktis menjaga kebersihan rumah tinggal bersama keluarga tanpa menyita waktu akhir pekan Anda. Dikerjakan dengan checklist terstruktur oleh cleaner terlatih dari Gett Life.',
    baseDurationMinutes: 120,
    durationLabel: '2 / 3 / 4 jam',
    basePriceIdr: 95000,
    inclusions: ['Menyapu & mengepel seluruh ruang', 'Pembersihan permukaan berdebu', 'Merapikan kamar tidur & dapur'],
    idealFor: 'Rumah tinggal keluarga, hunian harian, & rutinitas mingguan',
  },
  {
    id: 'apartment-kos-cleaning',
    pillar: 'cleaning',
    number: '02',
    name: 'Cleaning Apartemen & Kos',
    shortDesc: 'Paket ringkas dan efisien untuk unit studio, 1BR, 2BR, maupun kamar kos agar selalu segar, rapi, dan nyaman dihuni.',
    fullDesc:
      'Dirancang khusus untuk ruang tinggal urban. Cleaner kami terbiasa menjaga area kaca balkon, pantry minimalis, kamar mandi kering, serta mengganti sprei sesuai permintaan Anda.',
    baseDurationMinutes: 90,
    durationLabel: '1,5 / 2 / 3 jam',
    basePriceIdr: 85000,
    inclusions: ['Pembersihan lantai & pantry', 'Sanitasi kamar mandi unit', 'Pengumpulan & buang sampah'],
    idealFor: 'Mahasiswa, profesional muda, & pemilik unit sewa harian',
  },
  {
    id: 'deep-cleaning',
    pillar: 'cleaning',
    number: '03',
    name: 'Deep Cleaning Dapur & Kamar Mandi',
    shortDesc: 'Pembersihan kerak membandel, noda minyak di kompor dan dinding dapur, serta desinfeksi sanitasi kamar mandi.',
    fullDesc:
      'Menjangkau sudut-sudut tersembunyi yang jarang tersentuh pembersihan harian. Menggunakan cairan pembersih aman untuk keramik, granit, dan peralatan stainless steel.',
    baseDurationMinutes: 180,
    durationLabel: '3 / 4 jam',
    basePriceIdr: 175000,
    inclusions: ['Pengangkatan lemak area dapur', 'Sikat nat keramik & kloset', 'Desinfeksi keran & wastafel'],
    idealFor: 'Pembersihan berkala bulanan & persiapan menyambut tamu',
  },
  {
    id: 'office-commercial-cleaning',
    pillar: 'cleaning',
    number: '04',
    name: 'Cleaning Kantor & Komersial',
    shortDesc: 'Perawatan ruang kerja, ruang rapat, lobby, dan ruko dengan jadwal fleksibel di luar jam operasional kantor.',
    fullDesc:
      'Mendukung produktivitas tim melalui lingkungan kerja yang higienis. Tersedia opsi pemesanan sekali datang maupun langganan rutin mingguan melalui penawaran di aplikasi Gett Life.',
    baseDurationMinutes: 180,
    durationLabel: '3 / 4 jam',
    basePriceIdr: 195000,
    inclusions: ['Pembersihan meja & partisi kaca', 'Vacum karpet & pel lantai', 'Sanitasi pantry & toilet kantor'],
    idealFor: 'Kantor UMKM, studio kreatif, klinik kecil, & ruko',
  },
];

export const HOW_IT_WORKS_STEPS = [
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
];

export const WHY_CHOOSE_FEATURES = [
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
];

export const TESTIMONIALS: TestimonialItem[] = [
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
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apa itu Gett Life dan siapa pengelolanya?',
    answer:
      'Gett Life adalah platform aplikasi layanan on-demand Indonesia yang dikembangkan dan dikelola oleh PT Manason Jaya Mandiri. Aplikasi ini menggabungkan dua layanan utama, yaitu Gett Massage (pijat dan kebugaran panggilan) serta Gett Cleaning (jasa kebersihan rumah, apartemen, kos, dan kantor) yang didukung 1.000+ mitra terpercaya.',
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
];

export const PARTNERSHIP_POINTS = [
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
];
