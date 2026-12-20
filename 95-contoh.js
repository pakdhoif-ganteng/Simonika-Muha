/* =====================================================================
 * SIMONIKA — DATA AWAL (wajib, dipakai setup) & DATA CONTOH (opsional)
 * DATA_AWAL  : Hikmah, jenis pelanggaran, profil lembaga, lokasi bawaan.
 * contohData : sekolah fiktif lengkap untuk MODE DEMO peramban & uji coba
 *              server (isiDataContoh). Deterministik (PRNG berbenih) dan
 *              relatif terhadap tanggal hari ini. Semua nama FIKTIF.
 * ===================================================================== */
var CC = (typeof CC !== 'undefined' && CC) || {};

CC.DATA_AWAL = {
  Hikmah: [
    { kategori: 'Hadits', sumber: 'HR. Bukhari & Muslim', teks_arab: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ', terjemah: 'Sesungguhnya setiap amal tergantung pada niatnya.', hikmah: 'Luruskan niat setiap memulai pekerjaan dan pembelajaran.', sasaran: 'SEMUA' },
    { kategori: 'Hadits', sumber: 'HR. Ibnu Majah', teks_arab: 'طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ', terjemah: 'Menuntut ilmu itu wajib atas setiap muslim.', hikmah: 'Hadir tepat waktu adalah bagian dari kesungguhan menuntut ilmu.', sasaran: 'SISWA' },
    { kategori: 'Hadits', sumber: 'HR. Bukhari', teks_arab: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', terjemah: 'Sebaik-baik kalian adalah yang mempelajari Al-Qur\'an dan mengajarkannya.', hikmah: 'Jaga target tilawah dan hafalan harian.', sasaran: 'SEMUA' },
    { kategori: 'Hadits', sumber: 'HR. Al-Baihaqi', teks_arab: 'إِنَّ اللهَ يُحِبُّ إِذَا عَمِلَ أَحَدُكُمْ عَمَلًا أَنْ يُتْقِنَهُ', terjemah: 'Allah mencintai seseorang yang apabila bekerja, ia menyempurnakannya.', hikmah: 'Kinerja terbaik adalah amanah, bukan sekadar kewajiban administrasi.', sasaran: 'PEGAWAI' },
    { kategori: 'Hadits', sumber: 'HR. Muslim', teks_arab: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ', terjemah: 'Muslim sejati adalah yang orang lain selamat dari lisan dan tangannya.', hikmah: 'Sekolah tanpa perundungan dimulai dari menjaga lisan dan sikap.', sasaran: 'SISWA' },
    { kategori: 'Ayat', sumber: 'QS. Al-Mujadilah: 11', teks_arab: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ', terjemah: 'Allah mengangkat orang-orang beriman dan berilmu beberapa derajat.', hikmah: 'Ilmu dan iman adalah dua sayap kemuliaan.', sasaran: 'SEMUA' },
    { kategori: 'Hadits', sumber: 'HR. Ahmad', teks_arab: 'خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ', terjemah: 'Sebaik-baik manusia adalah yang paling bermanfaat bagi manusia lain.', hikmah: 'Layani siswa dan orang tua dengan sepenuh hati.', sasaran: 'PEGAWAI' },
    { kategori: 'Hadits', sumber: 'HR. Tirmidzi', teks_arab: 'الدَّالُّ عَلَى الْخَيْرِ كَفَاعِلِهِ', terjemah: 'Orang yang menunjukkan kebaikan seperti orang yang mengerjakannya.', hikmah: 'Berbagi materi dan inovasi adalah amal jariyah.', sasaran: 'SEMUA' }
  ],
  Jenis_Pelanggaran: [
    ['Terlambat masuk sekolah', 'Ringan', 2], ['Tidak memakai atribut lengkap', 'Ringan', 3], ['Tidak mengerjakan tugas', 'Ringan', 2],
    ['Membuang sampah sembarangan', 'Ringan', 2], ['Alpa / bolos pelajaran', 'Sedang', 5], ['Membawa HP saat KBM tanpa izin', 'Sedang', 5],
    ['Keluar sekolah tanpa izin', 'Sedang', 10], ['Berkata kasar / tidak sopan', 'Sedang', 10], ['Merokok', 'Berat', 25],
    ['Berkelahi', 'Berat', 30], ['Perundungan (bullying)', 'Berat', 40], ['Merusak fasilitas sekolah', 'Berat', 25]
  ],
  Profil_Lembaga: {
    nama: 'SMA Muhammadiyah Pangandaran', npsn: '20200000', akreditasi: 'A', alamat: 'Jl. Merdeka, Pangandaran, Jawa Barat',
    telepon: '(0265) 000000', email: 'sma.muh.pangandaran@contoh.sch.id', website: '', kepala_sekolah: '', nip_kepala: '', ketua_yayasan: '',
    visi: 'Terwujudnya generasi Islami yang unggul dalam prestasi, berakhlak mulia, dan berwawasan lingkungan.',
    misi: 'Menyelenggarakan pembelajaran bermutu berbasis nilai-nilai Al-Islam dan Kemuhammadiyahan.', tagline: 'Islami · Unggul · Berkemajuan', logo_id: '', kop_surat: ''
  },
  Lokasi: [{ id: 'LOK-UTAMA', nama: 'Gedung Utama Sekolah', lat: -7.6866, lng: 108.6500, radius_m: 120, qr_versi: 1, aktif: 'YA' }]
};

/* Baris siap-tulis untuk setup (hanya diisi bila tabelnya masih kosong) */
CC.barisAwal = function () {
  var o = {};
  o.Hikmah = CC.DATA_AWAL.Hikmah.map(function (h, i) { return Object.assign({ id: 'HKM-' + (i + 1), aktif: 'YA', urutan: i + 1 }, h); });
  o.Jenis_Pelanggaran = CC.DATA_AWAL.Jenis_Pelanggaran.map(function (j, i) { return { id: 'JP-' + ('0' + (i + 1)).slice(-2), nama: j[0], kategori: j[1], poin: j[2], aktif: 'YA' }; });
  o.Profil_Lembaga = Object.keys(CC.DATA_AWAL.Profil_Lembaga).map(function (k) { return { kunci: k, nilai: CC.DATA_AWAL.Profil_Lembaga[k] }; });
  o.Lokasi = CC.DATA_AWAL.Lokasi.map(function (l) { return Object.assign({}, l); });
  o.Config = Object.keys(CC.CONFIG_BAWAAN).map(function (k) { return { kunci: k, nilai: CC.CONFIG_BAWAAN[k][0], keterangan: CC.CONFIG_BAWAAN[k][1] }; });
  return o;
};

/* ---------- Data contoh: sekolah fiktif ---------- */
CC.contohData = function (opsi) {
  opsi = opsi || {};
  var benih = 20262027, acak = function () { benih |= 0; benih = benih + 0x6D2B79F5 | 0; var t = Math.imul(benih ^ benih >>> 15, 1 | benih); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  var pilih = function (a) { return a[Math.floor(acak() * a.length)]; }, antara = function (a, b) { return a + Math.floor(acak() * (b - a + 1)); };
  var dua = function (n) { return ('0' + n).slice(-2); }, w = CC.wib(), hari = w.tgl, ta = CC.CONFIG_BAWAAN.TA_AKTIF[0];
  var noUrut = 0, idn = function (p) { noUrut++; return p + '-' + ('00000' + noUrut).slice(-5); };
  var sandi = opsi.sandi || 'demo1234', salt = CC.env.uuid(), hash = CC.env.hash(sandi, salt);
  var D = { Users: [], Siswa: [], Pegawai: [], OrangTua_Siswa: [], Kelas: [], Mapel: [], Penugasan_Mengajar: [], Pengumuman: [], BerkasKu: [],
    Presensi_Pegawai: [], Jurnal_KBM: [], Sesi_Absensi: [], Presensi_Mapel: [], Kelas_Belajar: [], Episode: [], Materi_Dokumen: [], Progres_Belajar: [],
    SKP: [], Inovasi: [], Asesmen_Nilai: [], Kendali_Mutu: [], Presensi_Siswa_Harian: [], Pelanggaran: [], Poin_Rekap: [], SP: [], AlquranKU: [],
    Catatan_BK: [], Rekap_Hadir: [], Konseling: [], Tagihan: [], Pembayaran: [], Potongan_Tagihan: [], Laporan: [], Tindak_Lanjut: [], Audit_Log: [] };
  var akun = function (username, role, sub, ref, nama) { D.Users.push({ id: 'USR-' + username, username: username, hash_sandi: hash, salt: salt, role: role, sub_role: sub || '', ref_id: ref || '', nama: nama, status: 'aktif', wajib_ganti: opsi.wajibGanti ? 'Y' : 'N', last_login: '', dibuat: hari }); };
  var hp = function () { return '08' + pilih(['12', '13', '21', '52', '57', '77', '78']) + String(antara(10000000, 99999999)); };
  var lahir = function (thn) { return thn + '-' + dua(antara(1, 12)) + '-' + dua(antara(1, 28)); };

  /* Mapel & kelas */
  [['PAI', 'Pendidikan Agama Islam', 'Umum'], ['ISMUBA', 'Al-Islam & Kemuhammadiyahan', 'Muatan Lokal'], ['BAR', 'Bahasa Arab', 'Muatan Lokal'], ['MTK', 'Matematika', 'Umum'],
   ['BIN', 'Bahasa Indonesia', 'Umum'], ['BIG', 'Bahasa Inggris', 'Umum'], ['FIS', 'Fisika', 'Peminatan'], ['BIO', 'Biologi', 'Peminatan'], ['SEJ', 'Sejarah', 'Umum'],
   ['EKO', 'Ekonomi', 'Peminatan'], ['PJOK', 'PJOK', 'Umum'], ['INF', 'Informatika', 'Umum']].forEach(function (m) { D.Mapel.push({ id: m[0], nama: m[1], kelompok: m[2], kkm: 75 }); });
  /* Pegawai */
  var peg = [
    ['KS', 'Drs. Hidayat Nurjaman, M.Pd.', 'Kepala Sekolah', 'Pimpinan', 'L'], ['WK', 'Rina Marlina, S.Pd., M.Pd.', 'Wakasek Kurikulum', 'Guru', 'P'],
    ['G1', 'Euis Komariah, S.Pd.', 'Guru Matematika', 'Guru', 'P'], ['G2', 'Dedi Kurniawan, S.Pd.I.', 'Guru PAI', 'Guru', 'L'],
    ['G3', 'Nurul Hidayah, S.Pd.', 'Guru Bahasa Inggris', 'Guru', 'P'], ['G4', 'Hendra Gunawan, S.Si.', 'Guru Fisika', 'Guru', 'L'],
    ['G5', 'Yuyun Yuniarti, S.Pd.', 'Guru Bahasa Indonesia', 'Guru', 'P'], ['G6', 'Ujang Rahmat, S.Pd.', 'Guru PJOK / Kesiswaan', 'Guru', 'L'],
    ['G7', 'Lilis Suryani, S.Psi.', 'Guru BK', 'BK', 'P'], ['G8', 'Agus Setiawan, S.Kom.', 'Guru Informatika', 'Guru', 'L'],
    ['G9', 'Rahmat Hidayat, Lc.', 'Guru Bahasa Arab & ISMUBA', 'Guru', 'L'], ['G10', 'Wulan Septiani, S.Pd.', 'Guru Biologi', 'Guru', 'P'],
    ['G11', 'Iwan Ridwan, S.Pd.', 'Guru Sejarah & Ekonomi', 'Guru', 'L'],
    ['TU1', 'Yayan Sopyan, A.Md.', 'Kepala Tata Usaha', 'Tendik', 'L'], ['TU2', 'Neneng Rohmawati, S.E.', 'Bendahara', 'Tendik', 'P']
  ], NIP = {};
  peg.forEach(function (g, i) {
    var nip = '19' + antara(75, 95) + dua(antara(1, 12)) + dua(antara(1, 28)) + '20' + dua(antara(10, 22)) + dua(antara(1, 12)) + (i % 2 ? '2' : '1') + ('00' + (i + 1)).slice(-3);
    NIP[g[0]] = nip;
    D.Pegawai.push({ id: nip, NIP: nip, NUPTK: String(antara(1000000000, 9999999999)) + dua(i), nama: g[1], jabatan: g[2], kategori: g[3], jenis_kelamin: g[4], no_wa: hp(), email: '', tgl_lahir: lahir(antara(1975, 1995)), foto_id: '', status: 'aktif' });
  });
  /* ulang tahun hari ini — untuk menu Birthday */
  D.Pegawai[4].tgl_lahir = '1988' + hari.slice(4);
  /* Kelas */
  var kelas = [['x-1', 'X-1', 'X', 'G1'], ['x-2', 'X-2', 'X', 'G3'], ['xi-1', 'XI-1', 'XI', 'G4'], ['xi-2', 'XI-2', 'XI', 'G5'], ['xii-1', 'XII-1', 'XII', 'G10'], ['xii-2', 'XII-2', 'XII', 'G11']];
  kelas.forEach(function (k) { D.Kelas.push({ id: k[0], nama: k[1], tingkat: k[2], jurusan: k[2] === 'X' ? 'Umum' : 'MIPA/IPS', wali_kelas: NIP[k[3]], tahun_ajaran: ta }); });
  /* Penugasan: [kodeGuru, mapel, [kelas]] */
  var tugas = [['G1', 'MTK', ['x-1', 'x-2', 'xi-1', 'xi-2']], ['WK', 'MTK', ['xii-1', 'xii-2']], ['G2', 'PAI', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']],
    ['G3', 'BIG', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']], ['G4', 'FIS', ['x-1', 'x-2', 'xi-1', 'xii-1']], ['G5', 'BIN', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']],
    ['G6', 'PJOK', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']], ['G8', 'INF', ['x-1', 'x-2', 'xi-1', 'xi-2']], ['G9', 'BAR', ['x-1', 'x-2', 'xi-1', 'xi-2']],
    ['G9', 'ISMUBA', ['x-1', 'x-2', 'xi-1', 'xi-2', 'xii-1', 'xii-2']], ['G10', 'BIO', ['x-1', 'x-2', 'xi-1', 'xii-1']], ['G11', 'SEJ', ['x-1', 'x-2', 'xi-2', 'xii-2']], ['G11', 'EKO', ['xi-2', 'xii-2']]];
  tugas.forEach(function (t) { t[2].forEach(function (k) { D.Penugasan_Mengajar.push({ id: 'PNG-' + t[0] + '-' + t[1] + '-' + k, NIP: NIP[t[0]], id_mapel: t[1], id_kelas: k, tahun_ajaran: ta, jam_per_minggu: antara(2, 4) }); }); });
  /* Siswa (20 per kelas) */
  var depanL = ['Muhammad', 'Ahmad', 'Rizki', 'Fajar', 'Dimas', 'Ilham', 'Raka', 'Bagas', 'Fikri', 'Galih', 'Hafiz', 'Naufal', 'Rafli', 'Zidan', 'Yusuf', 'Daffa'];
  var depanP = ['Aisyah', 'Siti', 'Nabila', 'Putri', 'Zahra', 'Salsabila', 'Annisa', 'Rahma', 'Khansa', 'Nayla', 'Fitri', 'Hana', 'Azzahra', 'Kayla', 'Alya', 'Syifa'];
  var belakang = ['Ramadhan', 'Hidayat', 'Nugraha', 'Permana', 'Saputra', 'Lestari', 'Maulana', 'Fauziah', 'Kurnia', 'Pratama', 'Rahayu', 'Setiawan', 'Firdaus', 'Wahyudi', 'Nurjanah', 'Sulaeman'];
  var nisUrut = 0, SISWA = [];
  kelas.forEach(function (k) {
    var masuk = k[2] === 'X' ? 2026 : k[2] === 'XI' ? 2025 : 2024;
    for (var i = 0; i < 20; i++) {
      nisUrut++;
      var jk = acak() < 0.5 ? 'L' : 'P', nama = pilih(jk === 'L' ? depanL : depanP) + ' ' + pilih(belakang), nis = String(masuk).slice(2) + '10' + ('000' + nisUrut).slice(-3);
      var ortu = (jk === 'L' ? 'Bpk. ' : 'Ibu ') + pilih(['Asep', 'Dadang', 'Eem', 'Iis', 'Cecep', 'Neni', 'Ade', 'Yanti', 'Wawan', 'Tati']) + ' ' + pilih(belakang);
      var s = { id: nis, NIS: nis, NISN: '00' + antara(60000000, 99999999), nama: nama, jenis_kelamin: jk, tempat_lahir: pilih(['Pangandaran', 'Ciamis', 'Banjar', 'Tasikmalaya', 'Cijulang']), tgl_lahir: lahir(masuk - 15 - (acak() < 0.3 ? 1 : 0)),
        kelas: k[0], tahun_masuk: String(masuk), qr_token: CC.env.acak(6), nama_ortu: ortu, no_wa_ortu: hp(), email_ortu: '', alamat: 'Kec. ' + pilih(['Pangandaran', 'Parigi', 'Sidamulih', 'Kalipucang', 'Cijulang']) + ', Kab. Pangandaran', foto_id: '', status: 'aktif', keterangan: '' };
      D.Siswa.push(s); SISWA.push(s);
      akun(nis, 'SW', '', nis, nama);
      akun('ortu' + nis, 'OT', '', '', ortu);
      D.OrangTua_Siswa.push({ id: 'OTS-' + nis, id_user_ortu: 'USR-ortu' + nis, NIS: nis, hubungan: jk === 'L' ? 'Ayah' : 'Ibu' });
    }
  });
  SISWA[2].tgl_lahir = '2010' + hari.slice(4);                                    // siswa berulang tahun hari ini
  /* Akun staf (username mudah untuk demo) */
  akun('admin', 'SA', '', '', 'Administrator Sistem');
  akun('kepsek', 'KS', '', NIP.KS, D.Pegawai[0].nama);
  akun('wakakur', 'WK GR', 'GURU', NIP.WK, D.Pegawai[1].nama);
  akun('yayasan', 'KY', '', '', 'H. Mamat Rahmatullah (Ketua Yayasan)');
  akun('pengawas', 'PP', '', '', 'Dr. Budi Santosa, M.M. (Pengawas)');
  akun('guru', 'GR', 'GURU WALI', NIP.G1, D.Pegawai[2].nama);
  akun('bk', 'GR', 'BK', NIP.G7, D.Pegawai[8].nama);
  akun('kesiswaan', 'GR', 'GURU KESISWAAN', NIP.G6, D.Pegawai[7].nama);
  akun('tu', 'TU', '', NIP.TU1, D.Pegawai[13].nama);
  akun('bendahara', 'TU', '', NIP.TU2, D.Pegawai[14].nama);
  ['G2', 'G3', 'G4', 'G5', 'G8', 'G9', 'G10', 'G11'].forEach(function (g) { var p = D.Pegawai.filter(function (x) { return x.NIP === NIP[g]; })[0]; akun(NIP[g], 'GR', kelas.some(function (k) { return k[3] === g; }) ? 'GURU WALI' : 'GURU', NIP[g], p.nama); });
  /* akun pintasan siswa & ortu untuk demo = siswa pertama X-1 */
  akun('siswa', 'SW', '', SISWA[0].NIS, SISWA[0].nama);
  akun('ortu', 'OT', '', '', SISWA[0].nama_ortu);
  D.OrangTua_Siswa.push({ id: 'OTS-demo', id_user_ortu: 'USR-ortu', NIS: SISWA[0].NIS, hubungan: 'Wali' });

  /* Hari sekolah (Senin–Jumat) mundur dari hari ini */
  var hariSekolah = function (n) { var a = [], d = hari; while (a.length < n) { var dow = new Date(d + 'T00:00:00Z').getUTCDay(); if (dow >= 1 && dow <= 5) a.push(d); d = CC.tambahHari(d, -1); } return a.reverse(); };
  var lalu = hariSekolah(16).filter(function (d) { return d < hari; }).slice(-12);
  /* Presensi pegawai */
  var staf = D.Pegawai.filter(function (p) { return p.kategori !== 'Pimpinan' || true; });
  lalu.concat([hari]).forEach(function (d) {
    staf.forEach(function (p) {
      var r = acak(); if (d === hari && (w.menit < 6 * 60 + 30 || r < 0.15)) return;
      if (r < 0.05) { D.Presensi_Pegawai.push({ id: idn('PPG'), tanggal: d, NIP: p.NIP, jam_masuk: '', jam_pulang: '', status: pilih(['Izin', 'Sakit', 'Dinas']), metode: 'Surat', keterangan: 'Contoh', akurasi_m: '', jarak_m: '', id_lokasi: '', anomali: '' }); return; }
      var m = antara(6 * 60 + 20, 7 * 60 + 12), jm = dua(Math.floor(m / 60)) + ':' + dua(m % 60), plg = d === hari && w.menit < 15 * 60 ? '' : dua(15) + ':' + dua(antara(0, 40));
      D.Presensi_Pegawai.push({ id: idn('PPG'), tanggal: d, NIP: p.NIP, jam_masuk: jm, jam_pulang: plg, lat_masuk: -7.6866 + (acak() - 0.5) / 2000, lng_masuk: 108.65 + (acak() - 0.5) / 2000, jarak_m: antara(5, 80), akurasi_m: antara(8, 30), metode: 'GPS', status: m > 7 * 60 ? 'Terlambat' : 'Tepat', keterangan: '', lampiran_id: '', id_lokasi: 'LOK-UTAMA', anomali: '' });
    });
  });
  /* Jurnal KBM + sesi + presensi mapel + rekap hadir */
  var baris = 2, rekap = {}, rk = function (nis, bulan) { var k = nis + '|' + bulan; return rekap[k] = rekap[k] || { id: k, NIS: nis, bulan: bulan, H: 0, I: 0, S: 0, A: 0, sesi: 0, per_mapel: {}, datang: 0, terlambat: 0, diperbarui: hari }; };
  var materi = { MTK: ['Persamaan Kuadrat', 'Fungsi Eksponen', 'Trigonometri Dasar', 'Statistika Data Tunggal'], PAI: ['Iman kepada Kitab Allah', 'Adab Menuntut Ilmu', 'Zakat & Infak'], BIG: ['Descriptive Text', 'Procedure Text', 'Asking & Giving Opinion'],
    FIS: ['Gerak Lurus', 'Hukum Newton', 'Usaha & Energi'], BIN: ['Teks Eksposisi', 'Teks Anekdot', 'Hikayat'], PJOK: ['Bola Voli: Passing', 'Atletik: Lari Jarak Pendek'], INF: ['Berpikir Komputasional', 'Algoritma & Pemrograman'],
    BAR: ['Mufrodat Sekolah', 'Hiwar Perkenalan'], ISMUBA: ['Sejarah Muhammadiyah', 'Kepribadian Muhammadiyah'], BIO: ['Keanekaragaman Hayati', 'Sel'], SEJ: ['Kerajaan Islam di Nusantara', 'Pergerakan Nasional'], EKO: ['Permintaan & Penawaran', 'Bank Syariah'] };
  lalu.forEach(function (d, di) {
    tugas.forEach(function (t) {
      t[2].forEach(function (k, ki) {
        if ((di + ki + t[1].length) % 4) return;                                    // ±1 sesi per penugasan per 4 hari
        var roster = SISWA.filter(function (s) { return s.kelas === k; }), idJ = idn('JRN'), idS = idn('SES'), h = 0, rows = [];
        var mulai = antara(7, 13), jam = dua(mulai) + ':' + pilih(['00', '15', '30']);
        roster.forEach(function (s) {
          var r = acak(), st = r < 0.86 ? 'H' : r < 0.92 ? 'I' : r < 0.96 ? 'S' : 'A'; if (st === 'H') h++;
          rows.push({ id: idn('PMP'), id_sesi: idS, NIS: s.NIS, waktu: st === 'H' ? d + ' ' + dua(mulai) + ':' + dua(antara(0, 9)) : '', metode: st === 'H' ? pilih(['QR Sesi', 'QR Sesi', 'Scan Kartu']) : st === 'A' ? 'Otomatis' : 'Manual', lat: '', lng: '', jarak_m: '', status: st, alasan: st === 'I' || st === 'S' ? 'Surat orang tua' : '' });
          var x = rk(s.NIS, d.slice(0, 7)); x[st]++; x.sesi++; var pm = x.per_mapel[t[1]] = x.per_mapel[t[1]] || { H: 0, I: 0, S: 0, A: 0 }; pm[st]++;
        });
        var umur = lalu.length - di, status = umur > 4 ? 'Valid' : umur > 1 ? 'Diajukan' : 'Diajukan';
        if (di === lalu.length - 3 && t[0] === 'G1' && ki === 0) status = 'Ditolak';
        D.Jurnal_KBM.push({ id: idJ, tanggal: d, jam_ke: String(antara(1, 8)), NIP: NIP[t[0]], id_kelas: k, id_mapel: t[1], materi: pilih(materi[t[1]] || ['Materi pokok']), tujuan: 'Peserta didik mampu memahami konsep dan menerapkannya.', lampiran: '[]',
          ringkasan_hadir: h + '/' + roster.length + ' (' + Math.round(h / roster.length * 100) + '%)', hadir: h, total: roster.length, status: status, validator: status === 'Valid' ? D.Pegawai[1].nama : status === 'Ditolak' ? D.Pegawai[1].nama : '',
          catatan_validasi: status === 'Ditolak' ? 'Lengkapi tujuan pembelajaran & lampiran bahan ajar.' : '', dibuka: d + ' ' + jam + ':00', ditutup: d + ' ' + dua(mulai + 1) + ':' + pilih(['20', '30', '45']) + ':00' });
        D.Sesi_Absensi.push({ id: idS, id_jurnal: idJ, token_aktif: 'HMAC-dinamis', mulai: d + ' ' + jam + ':00', akhir: d + ' ' + dua(mulai + 1) + ':30:00', id_lokasi: '', mode_qr: 'keduanya', status: 'Selesai', baris_awal: baris, jumlah_baris: rows.length });
        baris += rows.length; D.Presensi_Mapel = D.Presensi_Mapel.concat(rows);
      });
    });
  });
  /* Presensi datang (gerbang) hari-hari lalu → rekap datang/terlambat */
  lalu.slice(-5).concat(w.menit >= 7 * 60 ? [hari] : []).forEach(function (d) {
    SISWA.forEach(function (s) {
      if (acak() < 0.06) return;
      var m = antara(6 * 60 + 15, 7 * 60 + 10), telat = m > 7 * 60;
      D.Presensi_Siswa_Harian.push({ id: idn('PSH'), tanggal: d, NIS: s.NIS, jam_datang: dua(Math.floor(m / 60)) + ':' + dua(m % 60), metode: 'Scan Kartu', status: telat ? 'Terlambat' : 'Tepat', pencatat: D.Pegawai[13].nama });
      var x = rk(s.NIS, d.slice(0, 7)); x.datang++; if (telat) x.terlambat++;
    });
  });
  Object.keys(rekap).forEach(function (k) { var x = rekap[k]; x.per_mapel = JSON.stringify(x.per_mapel); D.Rekap_Hadir.push(x); });

  /* Kedisiplinan & SP */
  var JP = CC.barisAwal().Jenis_Pelanggaran, poin = {};
  for (var i = 0; i < 34; i++) {
    var s = SISWA[antara(0, SISWA.length - 1)], j = acak() < 0.8 ? JP[antara(0, 7)] : JP[antara(8, 9)], d = pilih(lalu);
    D.Pelanggaran.push({ id: idn('PLG'), tanggal: d, NIS: s.NIS, id_jenis: j.id, poin: j.poin, pencatat: D.Pegawai[7].nama, bukti_id: '', catatan: '' });
    poin[s.NIS] = (poin[s.NIS] || 0) + j.poin;
  }
  [SISWA[25], SISWA[47]].forEach(function (s, k) { D.Pelanggaran.push({ id: idn('PLG'), tanggal: lalu[lalu.length - 2 - k], NIS: s.NIS, id_jenis: 'JP-10', poin: 30, pencatat: D.Pegawai[7].nama, bukti_id: '', catatan: 'Ditangani Kesiswaan & BK' }); poin[s.NIS] = (poin[s.NIS] || 0) + 30; });
  Object.keys(poin).forEach(function (nis) {
    var lvl = poin[nis] >= 75 ? 3 : poin[nis] >= 50 ? 2 : poin[nis] >= 25 ? 1 : 0;
    D.Poin_Rekap.push({ NIS: nis, total_poin: poin[nis], level_sp_terakhir: lvl || '', update_terakhir: hari });
    if (lvl) {
      var terbit = nis === SISWA[25].NIS, th = hari.slice(0, 4);
      D.SP.push({ id: idn('SP'), nomor: terbit ? '001/SP-' + lvl + '/SMA-MP/' + th : '', NIS: nis, tingkat: lvl, tanggal: lalu[lalu.length - 2], total_poin: poin[nis], alasan: 'Akumulasi poin pelanggaran mencapai ' + poin[nis], status: terbit ? 'Terbit' : 'Usulan',
        pengusul: D.Pegawai[7].nama, penyetuju: terbit ? D.Pegawai[0].nama : '', tgl_setuju: terbit ? lalu[lalu.length - 1] : '', catatan: '', file_pdf_id: '', kode_verifikasi: terbit ? CC.env.hmac('SP|contoh|' + nis, 'QR').slice(0, 12) : '' });
    }
  });
  /* Al-Qur'anku */
  SISWA.forEach(function (s, i) {
    if (i % 3) return;
    for (var k = 0; k < antara(2, 6); k++) D.AlquranKU.push({ id: idn('QRN'), tanggal: pilih(lalu), NIS: s.NIS, kegiatan: pilih(['Tilawah', 'Tilawah', 'Hafalan', 'Murajaah']), surah_ayat: pilih(['Al-Mulk 1-15', 'Al-Kahfi 1-10', 'An-Naba 1-20', 'Yasin 1-30', 'Ar-Rahman 1-25']), jumlah: antara(5, 30), satuan: 'ayat', paraf_guru: acak() < 0.7 ? D.Pegawai[3].nama : '', status: acak() < 0.7 ? 'Diparaf' : 'Menunggu', catatan: '' });
  });
  /* BK */
  [SISWA[25], SISWA[47], SISWA[3]].forEach(function (s, k) {
    D.Catatan_BK.push({ id: idn('CBK'), NIS: s.NIS, tanggal: lalu[lalu.length - 1 - k], kategori: pilih(['Pribadi', 'Belajar', 'Sosial']), catatan: 'Ananda sudah mendapat pendampingan dan menunjukkan perkembangan positif.', tampil_ke_ortu: 'Y', BK: D.Pegawai[8].nama });
    D.Konseling.push({ id: idn('KSL'), NIS: s.NIS, tanggal: lalu[lalu.length - 2 - k], topik: pilih(['Motivasi belajar', 'Konflik teman sebaya', 'Manajemen waktu']), uraian: 'Sesi konseling individual.', tindak_lanjut: 'Pemantauan 2 pekan', BK: D.Pegawai[8].nama, status: k ? 'Selesai' : 'Proses' });
  });
  /* Anti-bullying (laporan anonim & non-anonim) */
  D.Laporan.push({ kode_tiket: 'TKT-CONTOH01', tanggal: lalu[lalu.length - 2] + ' 10:12:00', kategori: 'Siber (media sosial/chat)', kronologi: 'Ada grup chat kelas yang mengejek seorang teman dengan sebutan tidak pantas.', lokasi_kejadian: 'Grup WhatsApp', waktu_kejadian: lalu[lalu.length - 3], terlapor: '(dirahasiakan)', anonim: 'Y', id_pelapor_terenkripsi: '', bukti_id: '', tingkat: 'Sedang', status: 'Ditangani', penanggung_jawab: D.Pegawai[8].nama, diperbarui: lalu[lalu.length - 1] });
  D.Laporan.push({ kode_tiket: 'TKT-CONTOH02', tanggal: hari + ' 08:40:00', kategori: 'Verbal (ejekan/hinaan)', kronologi: 'Saya sering diejek saat jam istirahat di kantin.', lokasi_kejadian: 'Kantin', waktu_kejadian: hari, terlapor: 'Kakak kelas', anonim: 'N', id_pelapor_terenkripsi: CC.env.enkripsi('USR-siswa|' + SISWA[0].NIS), bukti_id: '', tingkat: '', status: 'Baru', penanggung_jawab: '', diperbarui: hari });
  D.Tindak_Lanjut.push({ id: idn('TL'), kode_tiket: 'TKT-CONTOH01', tanggal: lalu[lalu.length - 1], penanggung_jawab: D.Pegawai[8].nama, tindakan: 'Mediasi dengan pihak terkait & edukasi etika digital di kelas.', hasil: 'Grup chat dibersihkan, siswa meminta maaf.' });

  /* Kelas Belajar */
  [['G1', 'MTK', 'x-1', 'Matematika Seru Kelas X'], ['G2', 'PAI', 'x-1', 'Kajian Akhlak Pelajar'], ['G4', 'FIS', 'xi-1', 'Fisika Gerak & Gaya'], ['G8', 'INF', 'x-2', 'Dasar Pemrograman']].forEach(function (k, i) {
    var id = 'KB-' + (i + 1);
    D.Kelas_Belajar.push({ id: id, id_mapel: k[1], id_kelas: k[2], NIP_pengampu: NIP[k[0]], judul: k[3], deskripsi: 'Belajar mandiri berbasis video & dokumen ringkas.', cover_id: '', status: 'Terbit', dibuat: lalu[0] });
    var nEp = antara(3, 5);
    for (var e = 1; e <= nEp; e++) D.Episode.push({ id: id + '-E' + e, id_kelas_belajar: id, urutan: e, judul: 'Episode ' + e + ': ' + pilih(materi[k[1]] || ['Pengantar']), deskripsi: 'Simak video lalu kerjakan latihan singkat.', sumber: 'YouTube', id_video: 'M7lc1UVf-VE', durasi: antara(6, 18) + ':' + dua(antara(0, 59)), status: 'Terbit' });
    D.Materi_Dokumen.push({ id: id + '-D1', id_kelas_belajar: id, id_episode: '', judul: 'Ringkasan Materi (PDF)', jenis: 'PDF', id_file: '', nama_file: 'ringkasan.pdf', ukuran: 245000, mime: 'application/pdf' });
    SISWA.filter(function (s) { return s.kelas === k[2]; }).forEach(function (s, j) {
      if (j % 2) return; var pr = {}, sel = 0; for (var e2 = 1; e2 <= nEp; e2++) { var v = acak() < 0.6 ? 100 : antara(0, 80); pr[id + '-E' + e2] = v; if (v >= 90) sel++; }
      D.Progres_Belajar.push({ id: s.NIS + '|' + id, NIS: s.NIS, id_kelas_belajar: id, progres: JSON.stringify(pr), selesai: sel, persen: Math.round(sel / nEp * 100), terakhir_akses: pilih(lalu) });
    });
  });
  /* Asesmen */
  tugas.slice(0, 6).forEach(function (t) {
    t[2].slice(0, 3).forEach(function (k) {
      var nilai = {}, tot = 0, roster = SISWA.filter(function (s) { return s.kelas === k; });
      roster.forEach(function (s) { var v = antara(62, 98); nilai[s.NIS] = v; tot += v; });
      D.Asesmen_Nilai.push({ id: idn('ASM'), id_kelas: k, id_mapel: t[1], jenis: pilih(['Formatif', 'Sumatif']), judul: 'Penilaian ' + pilih(materi[t[1]] || ['Bab 1']), tanggal: pilih(lalu), NIP: NIP[t[0]], nilai: JSON.stringify(nilai), rata: Math.round(tot / roster.length * 10) / 10, keterangan: '' });
    });
  });
  /* E-Kinerja: SKP, Inovasi, Kendali Mutu */
  var per = hari.slice(0, 4) + '-S' + (+hari.slice(5, 7) >= 7 ? 1 : 2);
  ['G1', 'G2', 'G3', 'G4', 'G5', 'TU1'].forEach(function (g, i) {
    var st = ['Valid', 'Diajukan', 'Draft', 'Dinilai', 'Diajukan', 'Ditolak'][i];
    D.SKP.push({ id: idn('SKP'), NIP: NIP[g], periode: per, indikator: pilih(['Menyusun perangkat ajar', 'Melaksanakan pembelajaran', 'Melaksanakan penilaian']), uraian: 'Target terpenuhi sesuai kalender akademik.', target: '100%', realisasi: antara(80, 100) + '%', bukti_id: '', nilai: st === 'Valid' || st === 'Dinilai' ? antara(80, 95) : '', status: st, penilai: st === 'Valid' ? D.Pegawai[0].nama : '', catatan: st === 'Ditolak' ? 'Lengkapi bukti dukung.' : '', diperbarui: pilih(lalu) });
  });
  [['G8', 'Media Kuis Interaktif berbasis QR', 'Media Pembelajaran', 'Valid'], ['G9', 'Program Tahfidz Pagi 10 Menit', 'Program Sekolah', 'Diajukan'], ['G4', 'Praktikum Virtual Gerak Parabola', 'Metode Pembelajaran', 'Dinilai']].forEach(function (x) {
    D.Inovasi.push({ id: idn('INV'), NIP: NIP[x[0]], judul: x[1], kategori: x[2], uraian: 'Inovasi untuk meningkatkan keterlibatan siswa.', bukti_id: '', tautan: '', nilai: x[3] === 'Diajukan' ? '' : antara(82, 96), status: x[3], penilai: x[3] === 'Diajukan' ? '' : D.Pegawai[0].nama, catatan: '', tanggal: pilih(lalu) });
  });
  ['G1', 'G2', 'G3'].forEach(function (g) { CC.ASPEK_MUTU.forEach(function (a) { D.Kendali_Mutu.push({ id: idn('KMT'), NIP: NIP[g], periode: per, aspek: a, skor: antara(75, 96), catatan: '', supervisor: D.Pegawai[1].nama, tanggal: pilih(lalu) }); }); });
  /* Pengumuman & BerkasKu */
  D.Pengumuman.push({ id: 'PGM-1', judul: 'Penilaian Sumatif Akhir Semester', isi: 'PSAS dilaksanakan sesuai jadwal. Siswa wajib hadir 15 menit sebelum ujian dan membawa kartu QR.', sasaran: 'SEMUA', penting: 'YA', status: 'Terbit', oleh: D.Pegawai[1].nama, tanggal: lalu[lalu.length - 2], sampai: CC.tambahHari(hari, 14) });
  D.Pengumuman.push({ id: 'PGM-2', judul: 'Rapat Dinas Bulanan', isi: 'Rapat dinas seluruh guru & tendik, Jumat pukul 13.30 di ruang rapat.', sasaran: 'PEGAWAI', penting: 'TIDAK', status: 'Terbit', oleh: D.Pegawai[0].nama, tanggal: lalu[lalu.length - 1], sampai: CC.tambahHari(hari, 7) });
  [['SK Pembagian Tugas Mengajar', 'SK'], ['Dokumen KTSP ' + ta, 'Akreditasi'], ['Surat Undangan Rapat Komite', 'Surat Keluar']].forEach(function (b, i) {
    D.BerkasKu.push({ id: 'BRK-' + (i + 1), judul: b[0], kategori: b[1], tahun_ajaran: ta, nomor: (i + 1) + '/SMA-MP/' + hari.slice(0, 4), tanggal: pilih(lalu), id_file: '', nama_file: '', ukuran: '', mime: '', akreditasi: b[1] === 'Akreditasi' ? 'Y' : '', oleh: D.Pegawai[13].nama, keterangan: '', dibuat: pilih(lalu) });
  });
  /* Infak: Juli s/d bulan ini */
  var label = CC.CONFIG_BAWAAN.INFAK_LABEL[0], nom = +CC.CONFIG_BAWAAN.INFAK_NOMINAL[0], bln = [], th0 = +ta.slice(0, 4), b0 = th0 * 12 + 6, bNow = +hari.slice(0, 4) * 12 + (+hari.slice(5, 7) - 1);
  for (var b = b0; b <= Math.max(b0, bNow); b++) bln.push(Math.floor(b / 12) + '-' + dua(b % 12 + 1));
  D.Potongan_Tagihan.push({ id: 'POT-1', NIS: SISWA[5].NIS, tipe: 'Persen', nilai: 50, berlaku: 'Bulanan', mulai: bln[0], sampai: '', alasan: 'Beasiswa yatim', aktif: 'YA', oleh: D.Pegawai[13].nama, dibuat: bln[0] + '-01' });
  var kw = 0;
  SISWA.forEach(function (s, i) {
    var lunasSampai = i % 7 === 0 ? bln.length - 3 : i % 5 === 0 ? bln.length - 2 : bln.length - 1, grup = '';
    bln.forEach(function (p, k) {
      var pot = s.NIS === SISWA[5].NIS ? nom / 2 : 0, jml = nom - pot, jt = p + '-' + dua(+CC.CONFIG_BAWAAN.INFAK_JATUH_TEMPO[0]), lunas = k < lunasSampai;
      var st = lunas ? 'Lunas' : jt < hari ? 'Terlambat' : 'Belum Bayar', id = idn('TGH');
      if (!lunas && i === 1 && k === bln.length - 1) st = 'Menunggu Verifikasi';
      D.Tagihan.push({ id: id, NIS: s.NIS, jenis: 'Bulanan', periode: p, kode_tagihan: p, nama_tagihan: label + ' ' + CC.bulanLabel(p), jumlah_asal: nom, potongan: pot, jumlah: jml, alasan_potongan: pot ? 'Beasiswa yatim' : '', status: st, tanggal_terbit: p + '-01', jatuh_tempo: jt, tanggal_lunas: lunas ? CC.tambahHari(jt, -antara(1, 8)) : '', diterbitkan_oleh: D.Pegawai[14].nama, keterangan: '' });
      if (lunas || st === 'Menunggu Verifikasi') {
        var pid = idn('PBY'), baru = st === 'Menunggu Verifikasi';
        if (k % 3 === 0 || baru) { grup = pid; if (!baru) kw++; }
        D.Pembayaran.push({ id: pid, id_tagihan: id, NIS: s.NIS, jumlah: jml, metode: acak() < 0.7 ? 'Transfer' : 'Tunai', no_referensi: '', bukti_id: '', status: baru ? 'Menunggu' : 'Terverifikasi', tanggal_bayar: CC.tambahHari(jt, -antara(1, 8)), pembayar: s.nama_ortu,
          diverifikasi_oleh: baru ? '' : D.Pegawai[14].nama, diverifikasi_pada: baru ? '' : CC.tambahHari(jt, -1) + ' 10:00:00', catatan: '', grup_bayar: grup, no_kwitansi: baru ? '' : 'KW-' + p.slice(0, 4) + '-' + ('00000' + kw).slice(-6), lebih: '' });
      }
    });
  });
  /* Log aktivitas contoh */
  [['Rina Marlina, S.Pd., M.Pd.', 'WK', 'VALIDASI JURNAL', 'Jurnal MTK X-1'], ['Neneng Rohmawati, S.E.', 'TU', 'VERIFIKASI PEMBAYARAN', 'Infak ' + CC.bulanLabel(bln[bln.length - 2])], ['Ujang Rahmat, S.Pd.', 'GR', 'CATAT PELANGGARAN', SISWA[25].nama], ['Drs. Hidayat Nurjaman, M.Pd.', 'KS', 'TERBITKAN SP', 'SP-1 ' + SISWA[25].nama], ['Yayan Sopyan, A.Md.', 'TU', 'IMPOR SISWA', '120 siswa']]
    .forEach(function (x, i) { D.Audit_Log.push({ id: idn('LOG'), waktu: lalu[lalu.length - 1 - (i % 3)] + ' ' + dua(8 + i) + ':' + dua(antara(0, 59)) + ':00', user: x[0], peran: x[1], aksi: x[2], objek: x[3], sebelum: '', sesudah: '', ip_ua: '' }); });
  D.Audit_Log.sort(function (a, b) { return a.waktu < b.waktu ? -1 : 1; });
  return { data: D, sandi: sandi, ringkas: { siswa: SISWA.length, pegawai: D.Pegawai.length, akun: D.Users.length, jurnal: D.Jurnal_KBM.length, presensiMapel: D.Presensi_Mapel.length, tagihan: D.Tagihan.length } };
};
