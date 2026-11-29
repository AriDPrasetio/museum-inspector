export const ERA_LABELS = {
  all: "Semua Era",
  prasejarah: "Prasejarah",
  klasik: "Nusantara Klasik",
  kolonial: "Kolonial & Modern",
};

export const MEDIUM_LABELS = {
  batu: "Batu",
  logam: "Logam",
  tekstil: "Tekstil",
  naskah: "Naskah",
};

export const wings = [
  {
    id: "utara",
    name: "Sayap Utara - Prasejarah",
    floor: "Lantai 1",
    summary: "Koleksi perkakas batu dan jejak hunian manusia purba Nusntara",
  },
  {
    id: "barat",
    name: "Sayap Barat - Nusantara Klasik",
    floor: "Lantai 1",
    summary: "Arca batu, prasasti, dan perhiasan logam era kerajaan klasik.",
  },
  {
    id: "tengah",
    name: "Sayap Tengah - Maritim & Rempah",
    floor: "Lantai 1",
    summary: "Peta niaga, menuskrip pelayaran, dan tenun jalur perdagangan.",
  },
  {
    id: "timur",
    name: "Sayap Timur - Kolonial & Modern",
    floor: "Lantai 2",
    summary:
      "Arsip cetak, instrumen ukur, dan tekstil abad ke-18 hingga ke-20.",
  },
];

export const artifacts = [
  {
    id: "art-01",
    title: "Kapak Genggam Pacitan",
    wingId: "utara",
    era: "prasejarah",
    medium: "batu",
    year: "ca. 10.000 SM",
    origin: "Pacitan, Jawa Timur",
    description:
      "Alat batu serapih berujung runcing yang digunakan untuk memotong dan mengolah bahan makanan pada masa Paleolitikum.",
  },
  {
    id: "art-02",
    title: "Nekara Perunggu Pejeng",
    wingId: "utara",
    era: "prasejarah",
    medium: "logam",
    year: "ca. 300 SM",
    origin: "Gianyar, Bali",
    description:
      "Bejana perunggu berhias pola geometris yang berfungsi sebagai penanda status sosial dan instrumen upacara.",
  },
  {
    id: "art-03",
    title: "Arca Prajnaparamita",
    wingId: "barat",
    era: "klasik",
    medium: "batu",
    year: "Abad ke-13",
    origin: "Singosari, Jawa Timur",
    description:
      "Patung andesit berukir halus yang menggambarkan dewi kebijaksanaan dalam tradisi seni pahat Singosari.",
  },
  {
    id: "art-04",
    title: "Prasasti Tembaga Kudadu",
    wingId: "barat",
    era: "klasik",
    medium: "logam",
    year: "1294 M",
    origin: "Mojokerto, Jawa Timur",
    description:
      "Lempengan tembaga beraksara Jawa Kuno yang mencatat penganugerahan tanah sima pada masa awal Majapahit.",
  },
  {
    id: "art-05",
    title: "Naskah Lontar Kakawin",
    wingId: "barat",
    era: "klasik",
    medium: "naskah",
    year: "Abad ke-15",
    origin: "Lombok, Nusa Tenggara Barat",
    description:
      "Kumpulan bilah daun lontar bertulis aksara kawi yang mengisahkan epik keagamaan dan tata nilai masyarakat.",
  },
  {
    id: "art-06",
    title: "Kain Patola Jalur Rempah",
    wingId: "tengah",
    era: "klasik",
    medium: "tekstil",
    year: "Abad ke-16",
    origin: "Maluku Utara",
    description:
      "Kain tenun ikat ganda bernilai tinggi yang menjadi komoditas diplomasi dalam jaringan perdagangan rempah.",
  },
  {
    id: "art-07",
    title: "Astrolabe Pelayaran Nusantara",
    wingId: "tengah",
    era: "kolonial",
    medium: "logam",
    year: "1742 M",
    origin: "Banten",
    description:
      "Instrumen kuningan untuk membaca ketinggian bintang dan menentukan posisi lintang kapal di laut lepas.",
  },
  {
    id: "art-08",
    title: "Peta Manuskrip Pelabuhan Banda",
    wingId: "tengah",
    era: "kolonial",
    medium: "naskah",
    year: "1698 M",
    origin: "Kepulauan Banda",
    description:
      "Peta tinta tangan di atas kertas rag yang memetakan benteng, pelabuhan, dan kebun pala abad ke-17.",
  },
  {
    id: "art-09",
    title: "Kain Batik Tiga Negeri",
    wingId: "timur",
    era: "kolonial",
    medium: "tekstil",
    year: "1910 M",
    origin: "Pekalongan & Solo, Jawa Tengah",
    description:
      "Kain batik tulis lintas daerah yang memadukan pewarnaan merah Lasem, biru Pekalongan, dan sogan Solo.",
  },
  {
    id: "art-10",
    title: "Batu Nisan Berkaligrafi Pasai",
    wingId: "tengah",
    era: "klasik",
    medium: "batu",
    year: "1428 M",
    origin: "Aceh Utara",
    description:
      "Nisan batu berukir kaligrafi yang menandai kontak budaya antara kesultanan maritim dan pedagang samudra Hindia.",
  },
  {
    id: "art-11",
    title: "Surat Kabar Cetak Awal Hindia",
    wingId: "timur",
    era: "kolonial",
    medium: "naskah",
    year: "1885 M",
    origin: "Batavia (Jakarta)",
    description:
      "Arsip lembaran cetak bersejarah yang merekam dinamika niaga, pelayaran, dan kehidupan kota kolonial.",
  },
  {
    id: "art-12",
    title: "Kendi Logam Tuang Palembang",
    wingId: "barat",
    era: "klasik",
    medium: "logam",
    year: "Abad ke-14",
    origin: "Palembang, Sumatera Selatan",
    description:
      "Wadah air berbahan paduan logam dengan corot melengkung yang lazim ditemukan di situs permukiman sungai.",
  },
];
