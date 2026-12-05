export type CaseStudyStatus = 'Konsep / Skenario' | 'Proyek Awal'

export interface BrandIdentity {
  name: string
  instagramHandle: string
  instagramUrl: string
  location: string
  serviceArea: string
  tagline: string
  shortDescription: string
}

export interface ContactInfo {
  whatsappNumber: string
  whatsappMessageTemplate: string
  email: string
}

export interface HeroContent {
  headline: string
  subheadline: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  secondaryHref: string
}

export interface CoreValue {
  title: string
  description: string
}

export interface AboutContent {
  heading: string
  paragraphs: string[]
  commitment: string
  values: CoreValue[]
}

export interface Service {
  id: string
  title: string
  summary: string
  suitableFor: string[]
  scope: string[]
}

export interface EventCategory {
  id: string
  title: string
  description: string
  scaleNote: string
}

export interface FlexibleScope {
  heading: string
  description: string
  items: string[]
}

export interface WorkflowStep {
  code: string
  title: string
  description: string
}

export interface CaseStudy {
  id: string
  title: string
  category: string
  status: CaseStudyStatus
  challenge: string
  role: string
  outcome: string
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  context: string
  isPlaceholder: boolean
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface LinkItem {
  label: string
  href: string
  external?: boolean
}

export interface FooterContent {
  quickLinks: LinkItem[]
  socialLinks: LinkItem[]
  transparencyNote: string
  copyright: string
}

export interface IdeaCornerData {
  brand: BrandIdentity
  contact: ContactInfo
  hero: HeroContent
  about: AboutContent
  services: Service[]
  eventCategories: EventCategory[]
  flexibleScope: FlexibleScope
  workflow: WorkflowStep[]
  portfolioNote: string
  caseStudies: CaseStudy[]
  testimonialNote: string
  testimonials: Testimonial[]
  faqs: FaqItem[]
  navigation: LinkItem[]
  footer: FooterContent
}

export const siteProfile: BrandIdentity = {
  name: 'IdeaCorner',
  instagramHandle: '@ideacorner_management',
  instagramUrl: 'https://www.instagram.com/ideacorner_management/',
  location: 'Kota Padang, Sumatera Barat',
  serviceArea: 'Kota Padang dan area sekitar sesuai kesepakatan',
  tagline: 'Jasa & Event Organizer • Kota Padang',
  shortDescription:
    'Usaha rintisan jasa dan Event Organizer (EO) yang membantu perencanaan, koordinasi teknis, dan pengelolaan kegiatan di Kota Padang secara terarah dan terbuka.',
}

export const contact: ContactInfo = {
  whatsappNumber: '[Nomor WhatsApp IdeaCorner]',
  whatsappMessageTemplate:
    'Halo IdeaCorner, saya ingin berkonsultasi mengenai rencana kegiatan di Padang.',
  email: '[Email Resmi IdeaCorner]',
}

export const hero: HeroContent = {
  headline: 'Merancang dan Menjalankan Acara yang Lebih Tertata di Padang',
  subheadline:
    'IdeaCorner adalah mitra jasa dan Event Organizer rintisan di Kota Padang untuk perencanaan konsep, koordinasi teknis, dan dukungan operasional kegiatan.',
  primaryCtaLabel: 'Konsultasi via WhatsApp',
  secondaryCtaLabel: 'Lihat Layanan',
  secondaryHref: '#layanan',
}

export const about: AboutContent = {
  heading: 'Tentang IdeaCorner',
  paragraphs: [
    'IdeaCorner adalah usaha rintisan jasa dan Event Organizer (EO) yang tumbuh dari Kota Padang. Kami hadir sebagai mitra bagi panitia kampus, komunitas, pelaku UMKM, dan penyelenggara acara yang membutuhkan dukungan perencanaan serta koordinasi agar kegiatan berjalan lebih tertib.',
    'Sebagai usaha yang masih bertumbuh, kami memilih bekerja dengan komunikasi terbuka: menyepakati lingkup kerja, menyusun rencana yang realistis, dan menyesuaikan skala dukungan dengan kebutuhan serta anggaran yang tersedia.',
  ],
  commitment:
    'Kami mengutamakan ketelitian sejak tahap diskusi, kejelasan peran antar pihak, dan kesiapan menghadapi perubahan di lapangan.',
  values: [
    {
      title: 'Terarah Sejak Awal',
      description:
        'Kebutuhan, tujuan, dan batasan acara dipetakan sejak awal agar setiap langkah memiliki arah yang jelas.',
    },
    {
      title: 'Komunikasi Terbuka',
      description:
        'Perkembangan, kendala, dan keputusan penting dibicarakan secara terbuka agar tidak ada kejutan di hari-H.',
    },
    {
      title: 'Adaptif & Sigap',
      description:
        'Rencana disiapkan dengan matang, tetapi tetap fleksibel ketika kondisi di lapangan membutuhkan penyesuaian cepat.',
    },
  ],
}

export const services: Service[] = [
  {
    id: 'event-organizer',
    title: 'Event Organizer & Pengelolaan Acara',
    summary:
      'Pendampingan menyeluruh untuk merencanakan dan menjalankan acara, mulai dari pemetaan kebutuhan hingga evaluasi singkat setelah kegiatan.',
    suitableFor: [
      'Seminar dan kegiatan kampus',
      'Gathering komunitas',
      'Bazar dan aktivasi UMKM',
    ],
    scope: [
      'Penyusunan konsep acara',
      'Penyusunan rundown',
      'Koordinasi vendor dan tim',
      'Pengelolaan operasional hari-H',
    ],
  },
  {
    id: 'konsep-koordinasi',
    title: 'Perencanaan Konsep & Koordinasi Teknis',
    summary:
      'Bantuan menyusun konsep, alur acara, dan kebutuhan teknis agar ide dapat diterjemahkan menjadi rencana kerja yang realistis.',
    suitableFor: [
      'Panitia yang baru memulai perencanaan',
      'Acara dengan banyak pihak terlibat',
      'Kegiatan yang membutuhkan rundown detail',
    ],
    scope: [
      'Pemetaan ide dan tujuan acara',
      'Penyusunan alur dan rundown',
      'Daftar kebutuhan teknis',
      'Koordinasi antar pihak terkait',
    ],
  },
  {
    id: 'pendukung-operasional',
    title: 'Jasa Pendukung & Operasional Kegiatan',
    summary:
      'Dukungan operasional tambahan untuk melengkapi tim penyelenggara, terutama pada persiapan akhir dan pelaksanaan kegiatan.',
    suitableFor: [
      'Kegiatan dengan tim panitia terbatas',
      'Acara yang membutuhkan bantuan koordinasi lapangan',
      'Kebutuhan operasional mendadak',
    ],
    scope: [
      'Persiapan kebutuhan kegiatan',
      'Koordinasi registrasi dan tamu',
      'Dukungan teknis ringan di lokasi',
      'Bantuan pengaturan alur kegiatan',
    ],
  },
]

export const eventCategories: EventCategory[] = [
  {
    id: 'kegiatan-kampus',
    title: 'Kegiatan Kampus & Seminar',
    description:
      'Seminar, talkshow, pelatihan, atau kegiatan organisasi mahasiswa yang membutuhkan alur acara dan koordinasi peserta.',
    scaleNote:
      'Skala dan kebutuhan teknis disesuaikan dengan jumlah peserta serta fasilitas lokasi.',
  },
  {
    id: 'komunitas-gathering',
    title: 'Komunitas & Gathering',
    description:
      'Pertemuan komunitas, gathering, atau acara kebersamaan yang mengutamakan suasana akrab dan alur yang tertata.',
    scaleNote:
      'Format dapat disesuaikan dari pertemuan santai hingga acara dengan sesi formal.',
  },
  {
    id: 'bazar-umkm',
    title: 'Bazar & Aktivasi UMKM',
    description:
      'Kegiatan bazar, peluncuran produk, atau aktivasi brand lokal yang membutuhkan pengaturan tenant, alur pengunjung, dan koordinasi lapangan.',
    scaleNote:
      'Cakupan dukungan dapat disesuaikan dengan jumlah tenant dan durasi kegiatan.',
  },
  {
    id: 'acara-khusus',
    title: 'Acara Khusus & Perorangan',
    description:
      'Acara khusus seperti perayaan, reuni, atau pertemuan keluarga yang membutuhkan pendampingan perencanaan dan koordinasi.',
    scaleNote:
      'Lingkup kerja disepakati berdasarkan kebutuhan dan anggaran yang tersedia.',
  },
]

export const flexibleScope: FlexibleScope = {
  heading: 'Cakupan Fleksibel',
  description:
    'Tidak semua kegiatan membutuhkan lingkup kerja yang sama. IdeaCorner dapat dilibatkan pada sebagian atau seluruh tahapan berikut sesuai kebutuhan dan kesepakatan.',
  items: [
    'Pemetaan kebutuhan dan tujuan kegiatan',
    'Penyusunan konsep dan alur acara',
    'Penyusunan rundown dan daftar tugas',
    'Koordinasi vendor, pengisi acara, dan tim panitia',
    'Dukungan operasional saat persiapan dan hari-H',
    'Evaluasi singkat setelah kegiatan',
  ],
}

export const workflow: WorkflowStep[] = [
  {
    code: '01',
    title: 'Diskusi & Pemetaan Ide',
    description:
      'Kami mendengarkan kebutuhan, tujuan, batasan anggaran, dan gambaran acara yang ingin diwujudkan.',
  },
  {
    code: '02',
    title: 'Rencana Konsep & Penawaran',
    description:
      'Konsep, alur kerja, kebutuhan, dan lingkup dukungan disusun menjadi rencana yang jelas beserta penawaran.',
  },
  {
    code: '03',
    title: 'Persiapan & Koordinasi',
    description:
      'Rencana dieksekusi bersama: kebutuhan disiapkan, pihak terkait dikoordinasikan, dan kesiapan acara diperiksa.',
  },
  {
    code: '04',
    title: 'Eksekusi & Evaluasi Singkat',
    description:
      'Pada hari-H, alur acara dijaga agar berjalan tertib; setelahnya dilakukan evaluasi singkat untuk mencatat pembelajaran.',
  },
]

export const portfolioNote =
  'Seluruh studi kasus berikut merupakan skenario konsep tahap rintisan, bukan klaim proyek yang telah dilaksanakan. Label status ditampilkan secara jelas agar informasi tetap jujur dan proporsional.'

export const caseStudies: CaseStudy[] = [
  {
    id: 'seminar-karier-kampus',
    title: 'Skenario Seminar Karier Kampus',
    category: 'Kegiatan Kampus & Seminar',
    status: 'Konsep / Skenario',
    challenge:
      'Panitia mahasiswa membutuhkan alur acara yang jelas untuk seminar dengan pembicara tamu, sesi tanya jawab, dan peserta dari beberapa jurusan.',
    role: 'Menyusun konsep alur, rundown, daftar kebutuhan teknis, serta pembagian tugas panitia.',
    outcome:
      'Rencana rundown dan daftar koordinasi siap diuji pada rapat panitia sebelum tanggal kegiatan ditetapkan.',
  },
  {
    id: 'bazar-umkm-lokal',
    title: 'Skenario Bazar Produk Lokal UMKM',
    category: 'Bazar & Aktivasi UMKM',
    status: 'Konsep / Skenario',
    challenge:
      'Pelaku UMKM lokal ingin menggelar bazar akhir pekan dengan tenant terbatas dan alur pengunjung yang tertata di ruang terbuka.',
    role: 'Menyusun tata alur tenant, kebutuhan operasional, jadwal persiapan, dan rencana koordinasi lapangan.',
    outcome:
      'Gambaran tata letak, kebutuhan tenant, dan susunan jadwal siap dibahas dengan calon mitra lokasi.',
  },
  {
    id: 'gathering-komunitas-kreatif',
    title: 'Skenario Gathering Komunitas Kreatif',
    category: 'Komunitas & Gathering',
    status: 'Konsep / Skenario',
    challenge:
      'Komunitas kreatif di Padang membutuhkan format gathering yang santai namun tetap memiliki alur dan tujuan yang jelas.',
    role: 'Merancang alur sesi, ice breaker, kebutuhan ruang, dan pembagian peran tim penyelenggara.',
    outcome:
      'Rancangan alur gathering dan daftar kebutuhan siap disesuaikan dengan jumlah peserta serta lokasi yang dipilih.',
  },
]

export const testimonialNote =
  'Testimoni awal berikut merupakan contoh format umpan balik untuk tahap rintisan. Nama dan kutipan final akan diperbarui setelah memperoleh izin publikasi.'

export const testimonials: Testimonial[] = [
  {
    id: 'umpan-balik-panitia-kampus',
    quote:
      'Alur diskusinya membantu kami memetakan kebutuhan acara satu per satu, sehingga pembagian tugas panitia menjadi lebih jelas.',
    name: '[Nama Pemberi Umpan Balik]',
    role: 'Perwakilan panitia kegiatan kampus',
    context: 'Umpan balik konsep untuk skenario seminar kampus',
    isPlaceholder: true,
  },
  {
    id: 'umpan-balik-komunitas',
    quote:
      'Rundown yang disusun membuat kami lebih siap melihat bagian mana yang perlu disiapkan lebih awal.',
    name: '[Nama Pemberi Umpan Balik]',
    role: 'Pengurus komunitas lokal',
    context: 'Umpan balik konsep untuk skenario gathering komunitas',
    isPlaceholder: true,
  },
]

export const faqs: FaqItem[] = [
  {
    id: 'waktu-pemesanan',
    question: 'Berapa lama sebelumnya sebaiknya menghubungi IdeaCorner?',
    answer:
      'Untuk kegiatan sederhana, sebaiknya hubungi kami minimal 2–4 minggu sebelum acara. Untuk acara dengan kebutuhan teknis lebih kompleks, waktu persiapan yang lebih panjang akan membantu proses koordinasi.',
  },
  {
    id: 'penyesuaian-anggaran',
    question: 'Apakah anggaran dapat disesuaikan?',
    answer:
      'Ya. Lingkup dukungan dapat disesuaikan dengan anggaran yang tersedia. Kami akan membahas prioritas kebutuhan dan opsi cakupan kerja secara terbuka sejak tahap diskusi.',
  },
  {
    id: 'pembayaran-dp',
    question: 'Bagaimana sistem pembayaran dan DP?',
    answer:
      'Sistem pembayaran disepakati bersama sebelum pekerjaan dimulai. Umumnya terdapat uang muka (DP) untuk mengamankan jadwal, dengan pelunasan mengikuti tahapan yang tertulis pada penawaran.',
  },
  {
    id: 'area-layanan',
    question: 'Apakah melayani area di luar Kota Padang?',
    answer:
      'Fokus layanan kami berada di Kota Padang. Untuk area sekitar, dapat didiskusikan dengan mempertimbangkan jarak, kebutuhan kegiatan, dan biaya operasional.',
  },
  {
    id: 'sebagian-layanan',
    question: 'Apakah bisa menggunakan sebagian layanan saja?',
    answer:
      'Bisa. IdeaCorner dapat dilibatkan pada bagian tertentu, misalnya penyusunan konsep dan rundown saja atau dukungan operasional hari-H, sesuai kebutuhan.',
  },
]

export const navigation: LinkItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Alur Kerja', href: '#alur-kerja' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontak', href: '#kontak' },
]

export const footer: FooterContent = {
  quickLinks: [
    { label: 'Tentang', href: '#tentang' },
    { label: 'Layanan', href: '#layanan' },
    { label: 'Alur Kerja', href: '#alur-kerja' },
    { label: 'Portofolio', href: '#portofolio' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Kontak', href: '#kontak' },
  ],
  socialLinks: [
    {
      label: 'Instagram @ideacorner_management',
      href: 'https://www.instagram.com/ideacorner_management/',
      external: true,
    },
  ],
  transparencyNote:
    'Portofolio pada situs ini memuat skenario konsep tahap rintisan yang diberi label jelas. Kami tidak menampilkan nama klien atau klaim hasil yang belum dapat dibuktikan.',
  copyright: '© 2026 IdeaCorner. Seluruh hak cipta dilindungi.',
}

export const ideacornerData: IdeaCornerData = {
  brand: siteProfile,
  contact,
  hero,
  about,
  services,
  eventCategories,
  flexibleScope,
  workflow,
  portfolioNote,
  caseStudies,
  testimonialNote,
  testimonials,
  faqs,
  navigation,
  footer,
}
