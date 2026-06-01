import { Property, Testimonial } from './types';

export const PROPERTIES: Property[] = [
  {
    id: "prop-1",
    name: "Griya Dewanda Minimalist",
    location: "Gading Serpong, Tangerang",
    price: "Rp 1,2 Milyar",
    numericPrice: 1200000000,
    type: "Minimalist",
    beds: 3,
    baths: 2,
    sqft: 90,
    landSqft: 120,
    carport: 2,
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    isPromoDP0: true,
    isHotDeal: false,
    badges: ["DP 0%", "Free Biaya Akad", "Sertifikat SHM"],
    description: "Hunian minimalis modern dua lantai dengan tata ruang terbuka, pencahayaan alami maksimal, dan taman belakang privat di kawasan Gading Serpong.",
    detailedDescription: "Terinspirasi dari gaya hidup scandinavian-modern yang praktis namun berkelas tinggi. Sempurna untuk keluarga muda dinamis dengan konsep open-plan layout yang mengoptimalkan aliran udara, taman belakang rindang, serta akses hanya 5 menit ke Summarecon Mall Serpong, rumah sakit internasional, dan sekolah-sekolah terkemuka.",
    amenities: ["Keamanan 24 Jam", "Sistem Selokan Tertutup", "Taman Bermain Anak", "Akses Tol 5 Menit", "Serat Optik Internet"],
    cicilanEstimasi: "Rp 6.2 Juta / bulan"
  },
  {
    id: "prop-2",
    name: "Dewanda Smart-Cluster Luxury",
    location: "Cibubur, Jakarta Timur",
    price: "Rp 1,8 Milyar",
    numericPrice: 1800000000,
    type: "Cluster",
    beds: 4,
    baths: 3,
    sqft: 140,
    landSqft: 160,
    carport: 2,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    isPromoDP0: true,
    isHotDeal: true,
    badges: ["Hot Deal", "DP 0%", "Smart Home"],
    description: "Cluster eksklusif bersistem keamanan pintar 24 jam dengan integrasi solar panel, kunci pintu digital, dan lingkungan hijau asri.",
    detailedDescription: "Dewanda Smart-Cluster menggabungkan nilai arsitektur tropis yang megah dengan teknologi mutakhir. Setiap rumah dilengkapi dengan sistem smart-lock digital, sensor keamanan pintar, solar panel ramah lingkungan yang hemat listrik, serta sirkulasi silang udara untuk iklim dalam ruang yang sehat dan sejuk sepanjang hari.",
    amenities: ["Keamanan Ganda (Double Gate)", "CCTV Lingkungan 24 Jam", "Smart Home Device Kit", "Club House & Pool", "Solar Panel Mandiri"],
    cicilanEstimasi: "Rp 9.1 Juta / bulan"
  },
  {
    id: "prop-3",
    name: "Dewanda Urban Residence",
    location: "Bintaro Jaya, Jakarta Selatan",
    price: "Rp 2,1 Milyar",
    numericPrice: 2100000000,
    type: "Strategic",
    beds: 4,
    baths: 4,
    sqft: 180,
    landSqft: 200,
    carport: 3,
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    isPromoDP0: true,
    isHotDeal: false,
    badges: ["DP 0%", "8 Menit ke Stasiun MRT", "Premium Finish"],
    description: "Hunian strategis super-eksklusif berarsitektur kontemporer perkotaan, hanya selangkah menuju transportasi publik dan jalan tol.",
    detailedDescription: "Pilihan terbaik bagi profesional urban dengan mobilitas tinggi yang mendambakan kemewahan hunian di wilayah perbatasan langsung Jakarta. Rumah ini dilapisi bata ekspos premium pilihan dan panel kayu Solid Jati. Sangat dekat dengan akses tol JORR, stasiun MRT Bintaro, rumah sakit elite, serta distrik kuliner dan komersial terpadu.",
    amenities: ["Akses Jalan Lebar (Row 10m)", "Stasiun MRT Terdekat", "Jogging Track Eksklusif", "Sistem Kabel Bawah Tanah", "Private Balcony"],
    cicilanEstimasi: "Rp 10.8 Juta / bulan"
  },
  {
    id: "prop-4",
    name: "Dewanda Vista Investment",
    location: "BSD City, Tangerang Selatan",
    price: "Rp 980 Juta",
    numericPrice: 980000000,
    type: "Investment",
    beds: 2,
    baths: 2,
    sqft: 72,
    landSqft: 90,
    carport: 1,
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    isPromoDP0: true,
    isHotDeal: true,
    badges: ["Hot Deal", "DP 0%", "Cicilan Super Ringan"],
    description: "Unit terbatas dengan potensi kenaikan investasi tahunan sangat tinggi di jantung kawasan teknologi dan pendidikan BSD City.",
    detailedDescription: "Hunian bernilai investasi tinggi yang sangat cocok bagi pembeli rumah pertama maupun kolektor aset real estate. Terletak di klaster modern yang berkembang cepat dan bertetangga dengan Digital Hub BSD (Silicon Valley Indonesia) serta universitas terkemuka. Menjamin capital gain fantastis hingga 15% setiap tahunnya.",
    amenities: ["Area Komersial Klaster", "Dekat ICE BSD", "Keamanan Mandiri Mandiri", "Sistem Pembuangan Eco-Drain", "Taman Komunal"],
    cicilanEstimasi: "Rp 4.9 Juta / bulan"
  }
];

export const BENEFITS = [
  {
    id: "ben-1",
    title: "DP 0% Program",
    description: "Kemudahan kepemilikan hunian idaman tanpa beban uang muka yang tinggi. Seluruh skema kredit dikelola secara transparan dan bersahabat.",
    iconName: "Home"
  },
  {
    id: "ben-2",
    title: "Free Konsultasi KPR",
    description: "Diskusi mendalam bersama Property Advisor kami mengenai estimasi kualifikasi finansial, pemilihan tenor, hingga proses birokrasi bank secara gratis.",
    iconName: "MessageCircle"
  },
  {
    id: "ben-3",
    title: "Survey Rumah Gratis",
    description: "Layanan penjemputan eksekutif atau pendampingan langsung ke showroom proyek di lokasi mana pun yang Anda minati tanpa biaya tambahan.",
    iconName: "Calendar"
  },
  {
    id: "ben-4",
    title: "Proses Cepat & Mudah",
    description: "Pengumpulan dan verifikasi berkas administrasi kami dampingi secara penuh dan profesional hingga proses akad kredit dan serah terima kunci selesai.",
    iconName: "Zap"
  },
  {
    id: "ben-5",
    title: "Lokasi Strategis",
    description: "Seluruh listing kami diseleksi berdasarkan ketatnya standar akses jalan, kedekatan tol, transportasi publik, pusat belanja, serta fasilitas medis.",
    iconName: "MapPin"
  },
  {
    id: "ben-6",
    title: "Garansi Investasi Tinggi",
    description: "Kami hanya memasarkan properti di kawasan sunrise area yang prospektif dengan tren pertumbuhan nilai modal aset (capital gain) yang terjamin optimal.",
    iconName: "TrendingUp"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Rian & Maya",
    role: "Karyawan Swasta & Entrepreneur",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    comment: "Pelayanannya sangat profesional. Dari konsultasi budget sampai proses akad KPR dibantu tuntas oleh tim Mas Dewa. Terlebih dapat promo DP 0% yang sangat meringankan cashflow pernikahan awal kami!",
    propertyBought: "Griya Dewanda Minimalist"
  },
  {
    id: "test-2",
    name: "Dr. Handri Gunawan",
    role: "Dokter Spesialis & Investor Properti",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    comment: "Sebagai investor, saya sangat kritis mengenai angka dan prospek lokasi. Dewanda Property menyajikan analisis capital gain yang akurat, transparan, dan tidak dilebih-lebihkan. Sangat merekomendasikan agensi ini.",
    propertyBought: "Dewanda Vista Investment"
  },
  {
    id: "test-3",
    name: "Amanda Safira",
    role: "Wiraswasta",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    rating: 5,
    comment: "Metode VIP Survey-nya sangat luar biasa. Kami dijemput tepat waktu dan diberikan penjelasan yang detail dari A sampai Z secara edukatif tanpa paksaan membeli sama sekali. Cluster yang kami pilih pun sangat memuaskan.",
    propertyBought: "Dewanda Smart-Cluster Luxury"
  }
];

export const LOCATIONS = [
  "Semua Lokasi",
  "Gading Serpong, Tangerang",
  "Cibubur, Jakarta Timur",
  "Bintaro Jaya, Jakarta Selatan",
  "BSD City, Tangerang Selatan"
];

export const BUDGET_RANGES = [
  { label: "Semua Budget", value: 0 },
  { label: "Di bawah 1 Milyar", value: 1000000000 },
  { label: "1 Milyar - 1.5 Milyar", value: 1500000000 },
  { label: "1.5 Milyar - 2 Milyar", value: 2000000000 },
  { label: "Di atas 2 Milyar", value: 999900000000 }
];
