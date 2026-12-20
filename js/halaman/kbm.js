/* =====================================================================
 * SIMONIKA — KBM: jurnal mengajar + layar sesi QR dinamis, validasi,
 * Kelas Belajar (video & dokumen), Rekapitulasi KBM, Asesmen Siswa
 * ===================================================================== */
function lampiranHtml(l) { l = l || []; if (!l.length) return '<span class="redup">–</span>'; return l.map(function (x) { var u = typeof x === 'string' ? x : (x.url || ''); var j = typeof x === 'string' ? x.replace(/^https?:\/\//, '').slice(0, 40) : (x.judul || u); return /^https?:\/\//.test(u) ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + ik('link', 'k') + ' ' + esc(j) + '</a>' : esc(j); }).join('<br>'); }
function lampiranDariTeks(t) { return String(t || '').split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean).map(function (s) { return { url: s }; }); }
function lampiranKeTeks(l) { return (l || []).map(function (x) { return typeof x === 'string' ? x : x.url; }).join('\n'); }

/* ---------- JURNAL MENGAJAR (KBM) ---------- */
Router.daftar('jurnal', {
  judul: 'Jurnal Mengajar (KBM)', kerangka: 'tabel',
  sub: function (q) { return q.sesi ? 'Sesi KBM berlangsung · QR dinamis' : 'Buka sesi, presensi siswa & validasi jurnal'; },
  muat: function () { var a = [['kbm.list', {}]]; if (Sesi.me && Sesi.punya('SA GR')) a.push(['kbm.penugasan', {}]); return a; },
  render: function (ctx) {
    return muatData(ctx).then(function (h) {
      if (ctx.basi()) return;
      var list = h[0], pen = h[1] || null, sa = pen && pen.sesiAktif;
      if (ctx.q.sesi && sa && sa.id_sesi === ctx.q.sesi) return Jurnal.layarSesi(ctx, sa);
      if (ctx.q.sesi && !sa) { location.replace('#/jurnal'); return; }
      Jurnal.daftar(ctx, list, pen);
    });
  }
});
var Jurnal = {
  daftar: function (ctx, list, pen) {
    var st = list.stat, validator = Sesi.punya('SA WK'), guru = !!pen, sa = pen && pen.sesiAktif;
    var s = '';
    if (sa) s += '<div class="info hijau" style="margin-bottom:16px;align-items:center"><span class="titik-live"></span><span class="isi-lebar">Sesi <b>' + esc(sa.mapel) + ' · ' + esc(sa.kelas) + '</b> (jam ke-' + esc(sa.jam_ke) + ') sedang berlangsung sejak ' + F.jam(sa.mulai) + '.</span><a class="btn kecil hijau" href="#/jurnal?sesi=' + esc(sa.id_sesi) + '">' + ik('qr', 'k') + ' Buka layar sesi</a></div>';
    if (guru && !sa) s += '<div class="hero" style="margin-bottom:18px"><div class="baris antara"><div><span class="lencana-peran">SESI KBM BARU</span><h2 style="margin:10px 0 4px">Mulai mengajar dengan QR dinamis</h2><div class="kecil" style="color:#c9d8d0">Siswa memindai QR yang berganti tiap ' + esc(Sesi.setting('QR_SESI_DETIK', 60)) + ' detik · posisi GPS diverifikasi · alpa otomatis saat sesi ditutup.</div></div><button class="btn emas" data-aksi="buka" style="min-height:48px">' + ik('plus') + ' Buka Sesi KBM</button></div>' +
      (pen.penugasan.length ? '<div class="baris" style="margin-top:14px">' + pen.penugasan.map(function (p) { return '<button class="chip" style="background:rgba(255,255,255,.08);color:#fff;border-color:rgba(247,192,74,.35)" data-aksi="buka" data-k="' + esc(p.id_kelas + '|' + p.id_mapel) + '">' + esc(p.mapel) + ' · ' + esc(p.kelas) + '</button>'; }).join('') + '</div>' : '<div class="info emas" style="margin-top:14px">' + ik('info') + '<span>Belum ada penugasan mengajar untuk akun ini. Minta Wakasek Kurikulum mengisi Penugasan Mengajar.</span></div>') + '</div>';
    s += '<div class="grid g4" style="margin-bottom:18px">' + kpi({ t: 'Total Jurnal', n: F.angka(st.total), ikon: 'book' }) + kpi({ t: 'Menunggu Validasi', n: F.angka(st.menunggu), ikon: 'clock', warna: 'emas' }) + kpi({ t: 'Valid', n: F.angka(st.valid), ikon: 'checkCircle', warna: 'biru' }) + kpi({ t: 'Perlu Revisi', n: F.angka(st.revisi), ikon: 'xCircle', warna: st.revisi ? 'merah' : 'ungu' }) + '</div><div id="t-jurnal"></div>';
    ctx.el.innerHTML = s;
    var t = Tabel.buat($('#t-jurnal', ctx.el), {
      judul: validator ? 'Jurnal KBM · Validasi Wakasek Kurikulum' : 'Riwayat Jurnal KBM', ikon: 'book', data: list.rows, st: ctx.st.j = ctx.st.j || {}, pilih: validator, ekspor: { nama: 'Jurnal KBM' }, cari: 'Cari materi, guru, kelas…',
      kolom: [{ k: 'tanggal', label: 'Tanggal', fmt: function (v, r) { return '<b>' + F.tgl(v) + '</b><div class="mini redup">Jam ke-' + esc(r.jam_ke) + ' · ' + F.jam(r.dibuka) + (r.ditutup ? '–' + F.jam(r.ditutup) : '') + '</div>'; }, nilaiUrut: function (r) { return r.dibuka; } },
        !guru || validator ? { k: '_guru', label: 'Guru' } : null, { k: '_kelas', label: 'Kelas' }, { k: '_mapel', label: 'Mapel' },
        { k: 'materi', label: 'Materi', fmt: function (v) { return '<span class="potong" style="max-width:260px;display:inline-block">' + esc(v) + '</span>'; } },
        { k: 'hadir', label: 'Hadir', fmt: function (v, r) { return r.status === 'Berlangsung' ? '<span class="titik-live"></span> live' : esc(r.ringkasan_hadir || '–'); }, ekspor: function (r) { return r.ringkasan_hadir; } },
        { k: 'status', label: 'Status', fmt: function (v, r) { return lencana(v) + (r.catatan_validasi ? '<div class="mini redup" title="' + esc(r.catatan_validasi) + '">' + esc(String(r.catatan_validasi).slice(0, 30)) + '</div>' : ''); } }],
      filter: [{ k: 'status', label: 'Status' }, { k: '_kelas', label: 'Kelas' }, { k: '_mapel', label: 'Mapel' }].concat(!guru || validator ? [{ k: '_guru', label: 'Guru' }] : []),
      alat: validator ? '<button class="btn hijau kecil" data-aksi="validasi-massal">' + ik('check', 'k') + ' Validasi terpilih</button>' : '',
      aksi: function (r) { return '<button class="btn kecil" data-detail="' + esc(r.id) + '">' + ik('eye', 'k') + (validator && r.status === 'Diajukan' ? ' Validasi' : ' Detail') + '</button>'; },
      klik: function (r) { Jurnal.detail(ctx, r); }
    });
    ctx.on('click', '[data-detail]', function (e, b) { Jurnal.detail(ctx, list.rows.find(function (r) { return r.id === b.dataset.detail; })); });
    ctx.aksi('buka', function (d) { Jurnal.formBuka(ctx, pen, d.k); });
    ctx.aksi('validasi-massal', function (d, b) {
      var ids = t.terpilih().filter(function (id) { var r = list.rows.find(function (x) { return x.id === id; }); return r && r.status === 'Diajukan'; });
      if (!ids.length) return UI.toast('Centang jurnal berstatus Diajukan terlebih dahulu.');
      UI.konfirmasi('Validasi <b>' + ids.length + '</b> jurnal sekaligus sebagai <b>Valid</b>?', { ok: 'Validasi' }).then(function (y) { if (y) UI.sibuk(b, TS('kbm.validasiMassal', { ids: ids }, ctx)).then(function (r) { t.bersihkanPilihan(); UI.toast(r.jumlah + ' jurnal divalidasi.', 'sukses'); Router.muatUlang(); }, UI.galat); });
    });
    if (ctx.q.buka && guru && !sa) setTimeout(function () { if (!ctx.basi()) Jurnal.formBuka(ctx, pen, ctx.q.buka); }, 50);
  },
  formBuka: function (ctx, pen, kunci) {
    if (!pen.penugasan.length) return UI.toast('Belum ada penugasan mengajar.', 'galat');
    UI.formModal({ judul: 'Buka Sesi KBM', tombol: 'Buka Sesi & Tampilkan QR', sukses: false, nilai: { pen: kunci || (pen.penugasan[0].id_kelas + '|' + pen.penugasan[0].id_mapel), mode_qr: 'keduanya' },
      bidang: [{ k: 'pen', label: 'Kelas & mata pelajaran', tipe: 'pilih', kosong: false, wajib: true, penuh: true, opsi: pen.penugasan.map(function (p) { return [p.id_kelas + '|' + p.id_mapel, p.mapel + ' — ' + p.kelas]; }) },
        { k: 'jam_ke', label: 'Jam pelajaran ke-', wajib: true, ph: 'mis. 1-2' }, { k: 'mode_qr', label: 'Metode presensi', tipe: 'pilih', kosong: false, opsi: [['keduanya', 'QR dinamis + scan kartu'], ['dinamis', 'QR dinamis saja'], ['kartu', 'Scan kartu QR siswa saja']] },
        { k: 'materi', label: 'Materi pokok', wajib: true, penuh: true }, { k: 'tujuan', label: 'Tujuan pembelajaran', tipe: 'area', baris: 2 },
        { k: 'lampiran', label: 'Tautan lampiran (RPP/modul/foto kegiatan) — satu per baris', tipe: 'area', baris: 2, ph: 'https://drive.google.com/…' }],
      simpan: function (d) { var k = d.pen.split('|'); return T('kbm.buka', { id_kelas: k[0], id_mapel: k[1], jam_ke: d.jam_ke, materi: d.materi, tujuan: d.tujuan, mode_qr: d.mode_qr, lampiran: lampiranDariTeks(d.lampiran) }, { sesudah: [['kbm.penugasan', {}], ['kbm.list', {}]] }); },
      setelah: function (sa) { UI.toast('Sesi dibuka. Tampilkan QR ke siswa.', 'sukses'); Router.ke('jurnal', { sesi: sa.id_sesi }); }
    });
  },
  /* layar sesi: QR dihitung LOKAL dari kunci sesi (0 panggilan per rotasi), daftar hadir disegarkan tiap 5 dtk */
  layarSesi: function (ctx, sa) {
    var detik = +sa.detik || 60, kartu = sa.mode_qr !== 'dinamis', dinamis = sa.mode_qr !== 'kartu', live = null;
    Shell.judul('Sesi KBM · ' + sa.mapel + ' ' + sa.kelas, 'Jam ke-' + sa.jam_ke + ' · dimulai ' + F.jam(sa.mulai));
    ctx.el.innerHTML = '<div class="layar-sesi"><div class="qr-sesi" id="qr-sesi"><div class="baris antara"><span class="lencana-peran">' + esc(sa.mapel) + ' · ' + esc(sa.kelas) + '</span><span class="kecil" style="color:#c9d8d0"><span class="titik-live"></span> LIVE</span></div>' +
      (dinamis ? '<h3 style="margin:14px 0 4px">Pindai untuk presensi</h3><div class="kecil" style="color:#c9d8d0">Buka SIMONIKA › Scan QR, atau kamera HP</div><div class="qr-besar" style="margin-top:14px" id="qr-gambar"></div><div class="hitung-mundur"><i id="qr-mundur"></i></div><div class="kecil" style="color:#c9d8d0;margin-top:8px">QR berganti dalam <b id="qr-sisa">–</b> dtk · token <span class="mono" id="qr-tok"></span></div>'
        : '<div style="padding:40px 0">' + ik('idcard') + '<h3 style="margin:10px 0">Mode Scan Kartu</h3><div class="kecil" style="color:#c9d8d0">Pindai kartu QR pelajar satu per satu.</div></div>') +
      '<div class="baris" style="justify-content:center;margin-top:16px">' + (dinamis ? '<button class="btn btn-gelap" data-aksi="layar-penuh">' + ik('eye', 'k') + ' Layar penuh</button>' : '') + (kartu ? '<button class="btn emas" data-aksi="scan-kartu">' + ik('camera', 'k') + ' Scan kartu siswa</button>' : '') + '<button class="btn merah" data-aksi="tutup">' + ik('check', 'k') + ' Tutup Sesi</button></div></div>' +
      '<div class="kartu"><div class="kartu-kepala"><h3>' + ik('users') + 'Daftar Hadir</h3><span id="ring-hadir" class="lencana padat">–</span></div><div class="progres" style="margin-bottom:12px"><i id="bar-hadir" style="width:0"></i></div><div class="mini redup" style="margin-bottom:10px">Klik nama untuk koreksi manual (Izin/Sakit/Alpa/Hadir). Yang belum hadir saat sesi ditutup otomatis tercatat <b>Alpa</b>.</div><div class="daftar-hadir" id="daftar-hadir"><div class="tengah" style="grid-column:1/-1;padding:20px"><span class="putar"></span></div></div></div></div>';
    /* QR dinamis */
    var jendelaLalu = -1;
    var tik = function () {
      if (ctx.basi() || !document.body.contains(ctx.el)) return false;
      if (!dinamis) return true;
      var now = (Date.now() + API.selisih) / 1000, w = Math.floor(now / detik), sisa = Math.ceil((w + 1) * detik - now);
      if (w !== jendelaLalu) {
        jendelaLalu = w; var tok = Kripto.hmacB64url(String(w), sa.kunci).slice(0, 12);
        $('#qr-gambar', ctx.el).innerHTML = QR.svg(appUrl() + '#/scan?s=' + encodeURIComponent(sa.id_sesi) + '&t=' + tok, { ec: 'M' });
        $('#qr-tok', ctx.el).textContent = tok.slice(0, 4) + '…';
      }
      $('#qr-sisa', ctx.el).textContent = sisa; $('#qr-mundur', ctx.el).style.width = (sisa / detik * 100) + '%';
      return true;
    };
    var gambarHadir = function (d) {
      live = d; var el = $('#daftar-hadir', ctx.el); if (!el) return;
      el.innerHTML = d.daftar.map(function (s) { return '<button class="s ' + esc(s.status || '') + '" data-nis="' + esc(s.NIS) + '" title="' + esc(s.metode || '') + '">' + avatar(s.nama) + '<span class="isi-lebar potong" style="text-align:left">' + esc(s.nama) + (s.jam ? '<div class="mini">' + F.jam(s.jam) + '</div>' : '') + '</span><span class="st">' + esc(s.status || '·') + '</span></button>'; }).join('') || kosong('Roster kelas kosong.', 'users');
      $('#ring-hadir', ctx.el).textContent = d.hadir + ' / ' + d.total + ' hadir';
      $('#bar-hadir', ctx.el).style.width = (d.total ? d.hadir / d.total * 100 : 0) + '%';
    };
    var segarkan = function () { return API.panggil('kbm.sesiLive', { id_sesi: sa.id_sesi }, { diam: true }).then(gambarHadir, function (er) { if (er.code === 'NOT_FOUND' || /tidak aktif|ditutup/i.test(er.message)) location.replace('#/jurnal'); }); };
    ctx.nanti(function () {
      tik(); segarkan();
      var t1 = setInterval(function () { if (!tik()) clearInterval(t1); }, 1000);
      var t2 = setInterval(function () { if (ctx.basi() || !document.body.contains(ctx.el)) return clearInterval(t2); if (!document.hidden) segarkan(); }, 5000);
    });
    ctx.aksi('layar-penuh', function () { var e = $('#qr-sesi', ctx.el); if (document.fullscreenElement) document.exitFullscreen(); else if (e.requestFullscreen) e.requestFullscreen().catch(function () { }); });
    ctx.aksi('scan-kartu', function () {
      Pemindai.buka({ judul: 'Scan Kartu QR · ' + sa.kelas, petunjuk: 'Pindai kartu pelajar satu per satu.', contoh: 'SMNS.…',
        saatKode: function (kode) { return T('kbm.scanKartu', { id_sesi: sa.id_sesi, kode: kode }, { diam: true }).then(function (r) { segarkan(); return { ok: !r.duplikat, pesan: r.pesan }; }); } });
    });
    ctx.on('click', '#daftar-hadir [data-nis]', function (e, b) {
      var s = (live && live.daftar.find(function (x) { return x.NIS === b.dataset.nis; })) || {};
      var m = UI.modal({ judul: s.nama || b.dataset.nis, lebar: 'sempit', isi: '<div class="lbl-bidang">Ubah status kehadiran</div><div class="baris" style="margin-bottom:12px">' + [['H', 'Hadir'], ['I', 'Izin'], ['S', 'Sakit'], ['A', 'Alpa']].map(function (x) { return '<button class="chip' + (s.status === x[0] ? ' on' : '') + '" data-st="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div class="bidang"><label>Alasan / keterangan</label><input id="al-k" class="masukan" placeholder="mis. surat izin orang tua"></div>' });
      $$('[data-st]', m.el).forEach(function (c) { c.onclick = function () { UI.sibuk(c, T('kbm.koreksi', { id_sesi: sa.id_sesi, NIS: b.dataset.nis, status: c.dataset.st, alasan: $('#al-k', m.el).value }, { diam: true })).then(function () { m.tutup(); segarkan(); UI.toast('Status diperbarui.', 'sukses'); }, UI.galat); }; });
    });
    ctx.aksi('tutup', function () {
      var belum = live ? live.total - live.hadir : 0;
      UI.formModal({ judul: 'Tutup Sesi KBM', tombol: 'Tutup & Ajukan Jurnal', sukses: false, nilai: { materi: '' },
        atas: '<div class="info ' + (belum ? 'emas' : 'hijau') + '" style="margin-bottom:12px">' + ik('info') + '<span>' + (live ? live.hadir + ' dari ' + live.total + ' siswa hadir. ' : '') + (belum ? belum + ' siswa yang belum hadir akan tercatat <b>Alpa</b>' + (Sesi.setting('NOTIF_ALPA_ORTU', 'YA') === 'YA' ? ' dan orang tua menerima notifikasi WA' : '') + '.' : 'Semua siswa tercatat.') + '</span></div>',
        bidang: [{ k: 'materi', label: 'Materi akhir (kosongkan bila sama)', penuh: true }, { k: 'lampiran', label: 'Tautan lampiran / foto kegiatan (satu per baris)', tipe: 'area', baris: 2 }],
        simpan: function (d) { var p = { id_sesi: sa.id_sesi }; if (d.materi) p.materi = d.materi; if (d.lampiran) p.lampiran = lampiranDariTeks(d.lampiran); return T('kbm.tutup', p, { sesudah: [['kbm.list', {}], ['kbm.penugasan', {}]] }); },
        setelah: function (r) { UI.toast(r.pesan, 'sukses'); location.hash = '#/jurnal'; } });
    });
  },
  detail: function (ctx, r) {
    var validator = Sesi.punya('SA WK'), milik = r.NIP === (Sesi.me.nip || Sesi.me.ref) || Sesi.punya('SA');
    var m = UI.modal({ judul: 'Jurnal · ' + r._mapel + ' ' + r._kelas, lebar: 'lebar', isi: '<div class="tengah" style="padding:30px"><span class="putar"></span></div>' });
    Q('kbm.detail', { id: r.id }).then(function (d) {
      var j = d.jurnal, p = d.presensi || [], n = { H: 0, I: 0, S: 0, A: 0 }; p.forEach(function (x) { n[x.status] = (n[x.status] || 0) + 1; });
      m.isi.innerHTML = '<div class="grid g2"><table class="t">' + [['Guru', j._guru], ['Tanggal', F.hari(j.tanggal) + ', ' + F.tgl(j.tanggal, true)], ['Jam ke', j.jam_ke + ' (' + F.jam(j.dibuka) + (j.ditutup ? '–' + F.jam(j.ditutup) : '') + ')'], ['Materi', j.materi], ['Tujuan', j.tujuan || '–']].map(function (x) { return '<tr><td class="redup" style="width:30%">' + x[0] + '</td><td>' + esc(x[1]) + '</td></tr>'; }).join('') +
        '<tr><td class="redup">Lampiran</td><td>' + lampiranHtml(j.lampiran) + '</td></tr><tr><td class="redup">Status</td><td>' + lencana(j.status) + (j.validator ? ' <span class="mini redup">oleh ' + esc(j.validator) + '</span>' : '') + (j.catatan_validasi ? '<div class="kecil">' + esc(j.catatan_validasi) + '</div>' : '') + '</td></tr></table>' +
        '<div><div class="baris" style="gap:16px;margin-bottom:12px">' + Grafik.cincin(j.total ? (n.H / j.total * 100) : 0, { ukuran: 80 }) + '<div>Hadir <b>' + n.H + '</b> · Izin <b>' + n.I + '</b> · Sakit <b>' + n.S + '</b> · Alpa <b style="color:var(--merah)">' + n.A + '</b><div class="mini redup">' + esc(j.ringkasan_hadir || '') + '</div></div></div>' +
        '<div class="daftar-hadir" style="max-height:300px;overflow:auto">' + p.map(function (x) { return '<div class="s ' + esc(x.status) + '" data-nis="' + esc(x.NIS) + '" title="' + esc((x.metode || '') + (x.alasan ? ' · ' + x.alasan : '')) + '"><span class="isi-lebar potong">' + esc(x.nama) + '</span><span class="st">' + esc(x.status) + '</span></div>'; }).join('') + '</div></div></div>' +
        (validator && j.status === 'Diajukan' ? '<hr class="pemisah"><div class="bidang"><label>Catatan validasi (wajib bila ditolak)</label><textarea id="cat-val" rows="2"></textarea></div><div class="baris" style="margin-top:10px;justify-content:flex-end"><button class="btn merah" data-k="Ditolak">' + ik('xCircle', 'k') + ' Tolak / minta revisi</button><button class="btn hijau" data-k="Valid">' + ik('checkCircle', 'k') + ' Valid</button></div>' : '') +
        (milik && j.status === 'Ditolak' ? '<hr class="pemisah"><div class="bidang"><label>Perbaiki materi</label><input id="rev-materi" class="masukan" value="' + esc(j.materi) + '"></div><div class="bidang" style="margin-top:8px"><label>Tautan lampiran (satu per baris)</label><textarea id="rev-lamp" rows="2">' + esc(lampiranKeTeks(j.lampiran)) + '</textarea></div><div class="baris" style="margin-top:10px;justify-content:flex-end"><button class="btn emas" id="btn-revisi">' + ik('send', 'k') + ' Ajukan ulang</button></div>' : '');
      $$('[data-k]', m.el).forEach(function (b) { b.onclick = function () { var cat = $('#cat-val', m.el).value.trim(); if (b.dataset.k === 'Ditolak' && !cat) { $('#cat-val', m.el).focus(); return UI.toast('Isi catatan penolakan.', 'galat'); } UI.sibuk(b, TS('kbm.validasi', { id: j.id, keputusan: b.dataset.k, catatan: cat }, ctx)).then(function () { m.tutup(); UI.toast('Jurnal ' + (b.dataset.k === 'Valid' ? 'divalidasi.' : 'dikembalikan untuk revisi.'), 'sukses'); Router.muatUlang(); }, UI.galat); }; });
      var br = $('#btn-revisi', m.el); if (br) br.onclick = function () { UI.sibuk(br, TS('kbm.revisi', { id: j.id, materi: $('#rev-materi', m.el).value, lampiran: lampiranDariTeks($('#rev-lamp', m.el).value) }, ctx)).then(function () { m.tutup(); UI.toast('Jurnal diajukan ulang.', 'sukses'); Router.muatUlang(); }, UI.galat); };
      if (milik && d.sesi && j.status !== 'Valid') $$('.daftar-hadir [data-nis]', m.el).forEach(function (el) { el.style.cursor = 'pointer'; el.onclick = function () {
        UI.konfirmasi('Ubah status <b>' + esc(el.textContent) + '</b>', { judul: 'Koreksi Kehadiran', ok: 'Simpan', input: { label: 'Status baru (H/I/S/A) + alasan, mis. "I surat izin"', wajib: true } }).then(function (v) {
          if (!v) return; var st = v.trim().charAt(0).toUpperCase(); if ('HISA'.indexOf(st) < 0) return UI.toast('Awali dengan H, I, S, atau A.', 'galat');
          T('kbm.koreksi', { id_sesi: d.sesi.id, NIS: el.dataset.nis, status: st, alasan: v.slice(1).trim() }).then(function () { m.tutup(); UI.toast('Kehadiran dikoreksi.', 'sukses'); Jurnal.detail(ctx, r); }, UI.galat);
        }); }; });
    }, function (er) { m.isi.innerHTML = kosong(er.message, 'alert'); });
  }
};

/* ---------- KELAS BELAJAR ---------- */
Router.daftar('kelas-belajar', {
  judul: 'Kelas Belajar', kerangka: 'tabel',
  sub: function () { return 'Video episode & dokumen materi per mapel'; },
  muat: function (q) {
    if (q.id) return [['kb.detail', { id: q.id }]];
    if (q.tab === 'supervisi' && Sesi.punya('SA KS WK KY PP')) return [['kb.supervisi', {}]];
    var a = [['kb.katalog', {}]]; if (Sesi.me && Sesi.punya('SA GR')) a.push(['kbm.penugasan', {}]); return a;
  },
  render: function (ctx) {
    return muatData(ctx).then(function (h) {
      if (ctx.basi()) return;
      if (ctx.q.id) return KB.detail(ctx, h[0]);
      var sup = Sesi.punya('SA KS WK KY PP'), tab = sup ? UI.tab([['katalog', 'Katalog', 'play'], ['supervisi', 'Supervisi Guru', 'shieldCheck']], ctx.q.tab || 'katalog') : '';
      ctx.aksi('tab', function (d) { Router.ke('kelas-belajar', { tab: d.v === 'katalog' ? '' : d.v }); });
      if (ctx.q.tab === 'supervisi' && sup) { ctx.el.innerHTML = tab + '<div id="t-sup"></div>'; return KB.supervisi(ctx, h[0]); }
      KB.katalog(ctx, tab, h[0], h[1]);
    });
  }
});
var KB = {
  katalog: function (ctx, tab, rows, pen) {
    var sw = Sesi.punya('SW'), bisaBuat = pen && pen.penugasan && pen.penugasan.length;
    var st = ctx.st; st.f = st.f || '';
    var mapel = Array.from(new Set(rows.map(function (r) { return r.mapel; }))).sort();
    ctx.el.innerHTML = tab + '<div class="baris antara" style="margin-bottom:16px"><div class="baris"><div class="cari">' + ik('search', 'k') + '<input class="masukan" id="cari-kb" placeholder="Cari kelas belajar…" value="' + esc(st.q || '') + '"></div><select class="masukan" id="f-kb" style="width:auto"><option value="">Semua mapel</option>' + mapel.map(function (m) { return '<option' + (m === st.f ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') + '</select></div>' +
      (bisaBuat ? '<button class="btn emas" data-aksi="buat">' + ik('plus', 'k') + ' Buat Kelas Belajar</button>' : '') + '</div><div class="grid g3" id="grid-kb"></div>';
    var gambar = function () {
      var q = (st.q || '').toLowerCase(), d = rows.filter(function (r) { return (!st.f || r.mapel === st.f) && (!q || (r.judul + ' ' + r.mapel + ' ' + r.guru + ' ' + r.kelas).toLowerCase().indexOf(q) >= 0); });
      $('#grid-kb', ctx.el).innerHTML = d.length ? d.map(function (r) {
        return '<a class="kartu rapat klik" href="#/kelas-belajar?id=' + esc(r.id) + '" style="text-decoration:none;color:inherit;display:flex;flex-direction:column"><div class="sampul">' + (r.cover ? '<img loading="lazy" src="' + esc(Drive.gambar(r.cover, 640)) + '" alt="">' : ik('play', 'b')) + '<span class="lencana" style="position:absolute;left:10px;top:10px">' + esc(r.mapel) + '</span>' + (r.status !== 'Terbit' ? '<span class="lencana emas" style="position:absolute;right:10px;top:10px">' + esc(r.status) + '</span>' : '') + '</div>' +
          '<div style="padding:14px 16px;flex:1;display:flex;flex-direction:column;gap:6px"><b style="font:700 16px var(--f-judul)">' + esc(r.judul) + '</b><div class="kecil redup">' + esc(r.guru) + ' · Kelas ' + esc(r.kelas) + '</div><div class="mini redup">' + ik('video', 'k') + ' ' + r.episode + ' episode · ' + ik('file', 'k') + ' ' + r.dokumen + ' dokumen' + (r.durasi ? ' · ' + Math.round(r.durasi / 60) + ' mnt' : '') + '</div>' +
          (r.progres && r.progres.length ? '<div style="margin-top:auto">' + r.progres.map(function (p) { var n = Math.round(p.persen || 0); return Grafik.progres(n, n >= 100 ? 'hijau' : '') + '<div class="mini redup" style="margin:4px 0 6px">' + (sw ? '' : esc(p.nama.split(' ')[0]) + ' · ') + n + '% selesai</div>'; }).join('') + '</div>' : r.milik ? '<span class="lencana hijau" style="margin-top:auto;align-self:flex-start">Milik Anda</span>' : '') + '</div></a>';
      }).join('') : '<div style="grid-column:1/-1">' + kosong('Belum ada Kelas Belajar.', 'play') + '</div>';
    };
    gambar();
    $('#cari-kb', ctx.el).oninput = debounce(function () { st.q = this.value; gambar(); }, 140);
    $('#f-kb', ctx.el).onchange = function () { st.f = this.value; gambar(); };
    ctx.aksi('buat', function () { KB.formKelas(ctx, pen, null); });
  },
  formKelas: function (ctx, pen, kb) {
    var opsi = pen.penugasan.map(function (p) { return [p.id_kelas + '|' + p.id_mapel, p.mapel + ' — ' + p.kelas]; });
    UI.formModal({ judul: kb ? 'Ubah Kelas Belajar' : 'Buat Kelas Belajar', nilai: kb ? Object.assign({ pen: kb.id_kelas + '|' + kb.id_mapel }, kb) : { status: 'Terbit', pen: opsi[0] && opsi[0][0] },
      bidang: [{ k: 'pen', label: 'Kelas & mapel', tipe: 'pilih', kosong: false, wajib: true, penuh: true, opsi: opsi }, { k: 'judul', label: 'Judul', wajib: true, penuh: true }, { k: 'deskripsi', label: 'Deskripsi', tipe: 'area', baris: 3 }, { k: 'status', label: 'Status', tipe: 'pilih', kosong: false, opsi: ['Terbit', 'Draf'] }, { k: 'cover', label: 'Gambar sampul (opsional)', tipe: 'berkas', terima: 'image/*' }],
      berkas: { maksPx: 1280 },
      simpan: function (d) { var k = d.pen.split('|'), row = { id_kelas: k[0], id_mapel: k[1], judul: d.judul, deskripsi: d.deskripsi, status: d.status }; if (kb) row.id = kb.id; if (d.cover) row._berkas = Object.assign({ kolom: 'cover_id' }, d.cover); return TS('res.save', { r: 'kelas-belajar', row: row }, ctx); } });
  },
  embed: function (e) {
    if (!e) return '<div class="video" style="display:grid;place-items:center;color:#fff">' + kosong('Pilih episode.', 'play') + '</div>';
    var src = e.sumber === 'YouTube' ? 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(e.id_video) + '?rel=0&modestbranding=1' : Drive.pratinjau(e.id_video);
    return '<div class="video"><iframe src="' + esc(src) + '" title="' + esc(e.judul) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
  },
  detail: function (ctx, d) {
    var kb = d.kb, eps = d.episode.slice().sort(function (a, b) { return a.urutan - b.urutan; }), sw = Sesi.punya('SW'), milik = d.milik, pr = d.progres || {};
    var tampil = eps.filter(function (e) { return milik || e.status === 'Terbit'; });
    var aktif = tampil.find(function (e) { return e.id === ctx.q.ep; }) || tampil.find(function (e) { return sw && (pr[e.id] || 0) < 90; }) || tampil[0];
    Shell.judul(kb.judul, kb._mapel + ' · Kelas ' + kb._kelas + ' · ' + kb._guru);
    ctx.el.innerHTML = '<div class="baris antara" style="margin-bottom:14px"><a class="btn kecil hantu" href="#/kelas-belajar">' + ik('arrowL', 'k') + ' Katalog</a>' + (sw ? '<div class="baris" style="min-width:220px"><span class="kecil redup">Progres Anda</span><div class="isi-lebar">' + Grafik.progres(d.persen, d.persen >= 100 ? 'hijau' : '') + '</div><b id="persen-kb">' + d.persen + '%</b></div>' : '') +
      (milik ? '<div class="baris"><button class="btn kecil" data-aksi="ubah-kb">' + ik('edit', 'k') + ' Ubah</button><button class="btn kecil emas" data-aksi="tambah-ep">' + ik('plus', 'k') + ' Episode</button><button class="btn kecil" data-aksi="tambah-dok">' + ik('upload', 'k') + ' Dokumen</button></div>' : '') + '</div>' +
      '<div class="grid g84"><div><div id="pemutar">' + KB.embed(aktif) + '</div><div class="kartu" style="margin-top:14px"><div class="baris antara"><div><div class="mini redup">' + (aktif ? 'Episode ' + aktif.urutan + (aktif.durasi ? ' · ' + esc(aktif.durasi) : '') : '') + '</div><h3 style="margin:4px 0">' + esc(aktif ? aktif.judul : kb.judul) + '</h3></div>' +
      (sw && aktif ? '<button class="btn ' + ((pr[aktif.id] || 0) >= 90 ? 'hijau' : 'emas') + '" data-aksi="selesai" data-id="' + esc(aktif.id) + '">' + ik('checkCircle', 'k') + ((pr[aktif.id] || 0) >= 90 ? ' Sudah selesai' : ' Tandai selesai') + '</button>' : '') + '</div><p class="redup" style="margin-bottom:0">' + esc(aktif ? aktif.deskripsi : kb.deskripsi) + '</p></div>' +
      '<div class="kartu" style="margin-top:14px"><div class="kartu-kepala"><h3>' + ik('file') + 'Dokumen Materi</h3></div>' + (d.dokumen.length ? d.dokumen.map(function (x) { return '<div class="item-daftar"><span class="ik-kotak biru">' + ik(/pdf/.test(x.mime) ? 'file' : /image/.test(x.mime) ? 'image' : 'file') + '</span><div class="isi-lebar"><b>' + esc(x.judul) + '</b><div class="mini redup">' + esc(x.jenis || 'Modul') + (x.ukuran ? ' · ' + F.ukuran(x.ukuran) : '') + (x.nama_file ? ' · ' + esc(x.nama_file) : '') + '</div></div><a class="btn kecil" target="_blank" rel="noopener" href="' + esc(Drive.buka(x.id_file)) + '">' + ik('eye', 'k') + ' Buka</a>' + (milik ? '<button class="tbl-ikon" style="color:var(--merah)" data-hapus-dok="' + esc(x.id) + '">' + ik('trash') + '</button>' : '') + '</div>'; }).join('') : kosong('Belum ada dokumen.', 'file')) + '</div></div>' +
      '<div class="kartu" style="align-self:start"><div class="kartu-kepala"><h3>' + ik('list') + 'Daftar Episode</h3><span class="lencana">' + tampil.length + '</span></div><div class="daftar-ep">' + tampil.map(function (e, i) {
        var p = pr[e.id] || 0;
        return '<div class="baris nowrap" style="gap:6px"><button class="isi-lebar ' + (aktif && e.id === aktif.id ? 'on ' : '') + (p >= 90 ? 'ok' : '') + '" data-ep="' + esc(e.id) + '"><span class="no">' + (p >= 90 ? '✓' : e.urutan) + '</span><span class="isi-lebar"><b class="kecil">' + esc(e.judul) + '</b><div class="mini redup">' + esc(e.sumber) + (e.durasi ? ' · ' + esc(e.durasi) : '') + (e.status !== 'Terbit' ? ' · ' + esc(e.status) : '') + (sw && p && p < 90 ? ' · ' + p + '%' : '') + '</div></span></button>' +
          (milik ? '<span class="kolom" style="gap:2px"><button class="tbl-ikon" style="width:28px;height:24px" title="Naik" data-naik="' + i + '"' + (i ? '' : ' disabled') + '>' + ik('chevL', 'k') + '</button><button class="tbl-ikon" style="width:28px;height:24px" title="Ubah" data-ubah-ep="' + esc(e.id) + '">' + ik('edit', 'k') + '</button></span>' : '') + '</div>';
      }).join('') + (tampil.length ? '' : kosong('Belum ada episode.', 'video')) + '</div></div></div>';
    if (sw && aktif && !(pr[aktif.id] > 0)) T('kb.progres', { id_kelas_belajar: kb.id, id_episode: aktif.id, persen: 10 }, { diam: true }).catch(function () { });
    ctx.on('click', '[data-ep]', function (e, b) { Router.ke('kelas-belajar', { id: kb.id, ep: b.dataset.ep }); });
    ctx.aksi('selesai', function (ds, b) {
      if ((pr[ds.id] || 0) >= 90) return;
      UI.sibuk(b, T('kb.progres', { id_kelas_belajar: kb.id, id_episode: ds.id, persen: 100, selesai: true })).then(function (r) {
        pr[ds.id] = 100; Data.c[Data.kunci('kb.detail', { id: kb.id })] = { d: Object.assign({}, d, { progres: pr, persen: r.persen }), t: Date.now(), h: 0 };
        Object.keys(Data.c).forEach(function (k) { if (k.indexOf('kb.katalog') === 0 || k.indexOf('dash.data') === 0) Data.c[k].basi = true; });
        UI.toast('Alhamdulillah, episode selesai. Progres ' + r.persen + '%.', 'sukses');
        var nx = tampil[tampil.indexOf(aktif) + 1]; if (nx) Router.ke('kelas-belajar', { id: kb.id, ep: nx.id }); else Router.render(ctx.id, ctx.q, { diam: true });
      }, UI.galat);
    });
    if (!milik) return;
    ctx.aksi('ubah-kb', function () { Q('kbm.penugasan', {}).then(function (pen) { KB.formKelas(ctx, pen, kb); }); });
    ctx.aksi('tambah-ep', function () { KB.formEpisode(ctx, kb, null); });
    ctx.on('click', '[data-ubah-ep]', function (e, b) { KB.formEpisode(ctx, kb, eps.find(function (x) { return x.id === b.dataset.ubahEp; })); });
    ctx.on('click', '[data-naik]', function (e, b) { var i = +b.dataset.naik; if (!i) return; var ids = tampil.map(function (x) { return x.id; }); var t = ids[i]; ids[i] = ids[i - 1]; ids[i - 1] = t; UI.sibuk(b, TS('kb.episodeUrut', { id_kelas_belajar: kb.id, urutan: ids }, ctx)).then(function () { Router.muatUlang(); }, UI.galat); });
    ctx.on('click', '[data-hapus-dok]', function (e, b) { UI.konfirmasi('Hapus dokumen ini?', { bahaya: true, ok: 'Hapus' }).then(function (y) { if (y) TS('kb.dokumenHapus', { id: b.dataset.hapusDok }, ctx).then(function () { UI.toast('Dokumen dihapus.', 'sukses'); Router.muatUlang(); }, UI.galat); }); });
    ctx.aksi('tambah-dok', function () {
      UI.formModal({ judul: 'Unggah Dokumen Materi', sukses: 'Dokumen diunggah.', nilai: { jenis: 'Modul' }, berkas: { asli: true },
        bidang: [{ k: 'judul', label: 'Judul dokumen', wajib: true, penuh: true }, { k: 'jenis', label: 'Jenis', tipe: 'pilih', kosong: false, opsi: ['Modul', 'Ringkasan', 'Latihan', 'LKPD', 'Slide', 'Lainnya'] }, { k: 'id_episode', label: 'Terkait episode', tipe: 'pilih', kosong: '— Umum —', opsi: eps.map(function (e) { return [e.id, e.urutan + '. ' + e.judul]; }) },
          { k: 'berkas', label: 'Berkas (PDF/DOCX/PPTX/gambar, maks. 8 MB)', tipe: 'berkas', terima: '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,image/*' }],
        simpan: function (dt) { if (!dt.berkas) throw new ApiError('VALIDATION', 'Pilih berkas.', { berkas: 'Wajib' }); return TS('kb.dokumenSimpan', Object.assign({ id_kelas_belajar: kb.id }, dt), ctx); } });
    });
  },
  formEpisode: function (ctx, kb, ep) {
    var m = UI.formModal({ judul: ep ? 'Ubah Episode' : 'Tambah Episode', sukses: 'Episode tersimpan.', nilai: ep ? Object.assign({}, ep, { id_video: ep.sumber === 'YouTube' ? 'https://youtu.be/' + ep.id_video : ep.id_video }) : { sumber: 'YouTube', status: 'Terbit' },
      bidang: [{ k: 'judul', label: 'Judul episode', wajib: true, penuh: true }, { k: 'sumber', label: 'Sumber video', tipe: 'pilih', kosong: false, opsi: [['YouTube', 'YouTube (unlisted)'], ['Drive', 'Google Drive']] }, { k: 'durasi', label: 'Durasi', ph: 'mis. 12:30' },
        { k: 'id_video', label: 'Tautan video YouTube / ID berkas Drive', wajib: true, penuh: true, ph: 'https://youtu.be/…', bantu: 'Atau unggah video langsung ke Drive sekolah di bawah (otomatis mengisi kolom ini).' },
        { tipe: 'html', html: '<div class="baris"><button type="button" class="btn kecil" id="unggah-video">' + ik('upload', 'k') + ' Unggah video ke Drive</button><span class="mini redup" id="status-unggah"></span></div><div class="progres" style="margin-top:6px;display:none" id="bar-unggah"><i style="width:0"></i></div>' },
        { k: 'deskripsi', label: 'Deskripsi / tugas singkat', tipe: 'area', baris: 3 }, { k: 'status', label: 'Status', tipe: 'pilih', kosong: false, opsi: ['Terbit', 'Draf'] }],
      atas: ep ? '' : '', tombol: 'Simpan Episode',
      simpan: function (d) { var row = Object.assign({ id_kelas_belajar: kb.id }, d); if (ep) row.id = ep.id; return TS('kb.episodeSimpan', { row: row }, ctx); } });
    if (ep) $('.modal-kaki', m.el).insertAdjacentHTML('afterbegin', '<button class="btn merah" type="button" id="hapus-ep" style="margin-right:auto">' + ik('trash', 'k') + ' Hapus</button>');
    var he = $('#hapus-ep', m.el); if (he) he.onclick = function () { UI.konfirmasi('Hapus episode <b>' + esc(ep.judul) + '</b>?', { bahaya: true, ok: 'Hapus' }).then(function (y) { if (y) TS('kb.episodeHapus', { id: ep.id }, ctx).then(function () { m.tutup(); UI.toast('Episode dihapus.', 'sukses'); Router.muatUlang(); }, UI.galat); }); };
    $('#unggah-video', m.el).onclick = function () {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'video/*';
      inp.onchange = function () {
        var f = inp.files[0]; if (!f) return; var stt = $('#status-unggah', m.el), bar = $('#bar-unggah', m.el);
        stt.textContent = 'Menyiapkan unggahan…';
        T('kb.sesiUnggah', { id_kelas_belajar: kb.id, mime: f.type, nama: f.name, ukuran: f.size, origin: location.origin }, { diam: true }).then(function (r) {
          return new Promise(function (ok, gagal) {
            var x = new XMLHttpRequest(); x.open('PUT', r.url); x.setRequestHeader('Content-Type', f.type); bar.style.display = '';
            x.upload.onprogress = function (e) { if (e.lengthComputable) { var p = Math.round(e.loaded / e.total * 100); $('i', bar).style.width = p + '%'; stt.textContent = 'Mengunggah ' + p + '% · ' + F.ukuran(e.loaded) + ' / ' + F.ukuran(e.total); } };
            x.onload = function () { try { var j = JSON.parse(x.responseText); if (j.id) return ok(j.id); } catch (e) { } gagal(new Error('Unggah gagal (' + x.status + ').')); };
            x.onerror = function () { gagal(new Error('Koneksi terputus saat mengunggah.')); }; x.send(f);
          });
        }).then(function (id) { $('[name=sumber]', m.el).value = 'Drive'; $('[name=id_video]', m.el).value = id; stt.textContent = 'Selesai ✓ — klik Simpan Episode.'; }, function (er) { stt.textContent = er.message; UI.galat(er); });
      };
      inp.click();
    };
  },
  supervisi: function (ctx, rows) {
    Tabel.buat($('#t-sup', ctx.el), {
      judul: 'Supervisi Kelas Belajar per Guru', ikon: 'shieldCheck', data: rows, kunci: 'NIP', st: ctx.st.sup = ctx.st.sup || {}, ekspor: { nama: 'Supervisi Kelas Belajar' },
      kolom: [{ k: 'guru', label: 'Guru', fmt: function (v, r) { return '<div class="sel-orang">' + avatar(v) + '<div><b>' + esc(v) + '</b><small>' + esc(r.NIP) + '</small></div></div>'; } }, { k: 'kelas', label: 'Kelas belajar', angka: true }, { k: 'terbit', label: 'Terbit', angka: true }, { k: 'episode', label: 'Episode', angka: true }, { k: 'dokumen', label: 'Dokumen', angka: true },
        { k: 'rataProgres', label: 'Rata progres siswa', fmt: function (v) { return '<div style="min-width:120px">' + Grafik.progres(v) + '<span class="mini">' + v + '%</span></div>'; }, ekspor: function (r) { return r.rataProgres; } }, { k: 'lengkap', label: 'Kelengkapan', fmt: function (v) { return lencana(v); } }],
      filter: [{ k: 'lengkap', label: 'Kelengkapan' }]
    });
  }
};

/* ---------- REKAPITULASI KBM ---------- */
Router.daftar('rekap-kbm', {
  judul: 'Rekapitulasi KBM', kerangka: 'tabel',
  muat: function (q) { return [['kbm.rekap', q.per && q.per !== 'guru' ? { per: q.per } : {}]]; },
  render: function (ctx) {
    return muatData(ctx).then(function (h) {
      if (ctx.basi()) return;
      var rows = h[0], per = ctx.q.per || 'guru', label = { guru: 'Guru', kelas: 'Kelas', mapel: 'Mata Pelajaran' }[per];
      var tot = rows.reduce(function (a, r) { a.sesi += r.sesi; a.valid += r.valid; a.menunggu += r.menunggu; a.hadir += r.hadir; a.total += r.total; return a; }, { sesi: 0, valid: 0, menunggu: 0, hadir: 0, total: 0 });
      ctx.el.innerHTML = UI.tab([['guru', 'Per Guru', 'user'], ['kelas', 'Per Kelas', 'layers'], ['mapel', 'Per Mapel', 'book']], per) +
        '<div class="grid g4" style="margin-bottom:18px">' + kpi({ t: 'Total Sesi KBM', n: F.angka(tot.sesi), ikon: 'book' }) + kpi({ t: 'Jurnal Valid', n: F.persen(tot.sesi ? tot.valid / tot.sesi * 100 : 0), k: F.angka(tot.valid) + ' jurnal', ikon: 'checkCircle', warna: 'biru' }) + kpi({ t: 'Menunggu Validasi', n: F.angka(tot.menunggu), ikon: 'clock', warna: 'emas' }) + kpi({ t: 'Kehadiran Siswa', n: F.persen(tot.total ? tot.hadir / tot.total * 100 : 0), k: F.angka(tot.hadir) + ' dari ' + F.angka(tot.total), ikon: 'users', warna: 'ungu' }) + '</div>' +
        '<div class="grid g84"><div id="t-rekap"></div>' + kartu('% Kehadiran Siswa per ' + label, Grafik.horizontal(rows.slice().sort(function (a, b) { return b.persenHadir - a.persenHadir; }).slice(0, 12).map(function (r) { return { l: r.nama, v: r.persenHadir, w: r.persenHadir < 80 ? '#c5221f' : '#1B5E3F' }; }), { maks: 100, fmt: function (v) { return v + '%'; } }), { ikon: 'chart' }) + '</div>';
      ctx.aksi('tab', function (d) { Router.ke('rekap-kbm', { per: d.v === 'guru' ? '' : d.v }); });
      Tabel.buat($('#t-rekap', ctx.el), {
        judul: 'Rekap per ' + label, ikon: 'chart', data: rows, kunci: 'kunci', st: ctx.st[per] = ctx.st[per] || {}, ekspor: { nama: 'Rekap KBM per ' + label }, urutAwal: ['sesi', -1],
        kolom: [{ k: 'nama', label: label, fmt: function (v) { return '<b>' + esc(v) + '</b>'; } }, { k: 'sesi', label: 'Sesi', angka: true }, { k: 'valid', label: 'Valid', angka: true }, { k: 'menunggu', label: 'Menunggu', angka: true }, { k: 'ditolak', label: 'Ditolak', angka: true },
          { k: 'persenValid', label: '% Valid', angka: true, fmt: function (v) { return v + '%'; } }, { k: 'persenHadir', label: '% Hadir', angka: true, fmt: function (v) { return '<b style="color:' + (v < 80 ? 'var(--merah)' : 'var(--hijau-teks)') + '">' + v + '%</b>'; } }]
      });
    });
  }
});

/* ---------- ASESMEN SISWA ---------- */
Router.daftar('asesmen', {
  judul: 'Asesmen Siswa', kerangka: 'tabel',
  muat: function () { var a = [['asesmen.list', {}]]; if (Sesi.me && Sesi.punya('SA GR')) a.push(['kbm.penugasan', {}]); return a; },
  render: function (ctx) {
    return muatData(ctx).then(function (h) {
      if (ctx.basi()) return;
      if (Sesi.punya('SW OT')) return Asesmen.siswa(ctx, h[0]);
      Asesmen.guru(ctx, h[0], h[1]);
    });
  }
});
var Asesmen = {
  siswa: function (ctx, rows) {
    var rata = rows.length ? Math.round(rows.reduce(function (a, r) { return a + (+r.nilai || 0); }, 0) / rows.length * 10) / 10 : 0, tuntas = rows.filter(function (r) { return +r.nilai >= +r.kkm; }).length;
    var mp = {}; rows.forEach(function (r) { (mp[r._mapel] = mp[r._mapel] || []).push(+r.nilai || 0); });
    ctx.el.innerHTML = '<div class="grid g4" style="margin-bottom:18px">' + kpi({ t: 'Rata-rata Nilai', n: rata, ikon: 'award' }) + kpi({ t: 'Penilaian', n: rows.length, ikon: 'clipboard', warna: 'biru' }) + kpi({ t: 'Tuntas KKM', n: tuntas, k: 'dari ' + rows.length + ' penilaian', ikon: 'checkCircle', warna: 'emas' }) + kpi({ t: 'Belum Tuntas', n: rows.length - tuntas, ikon: 'alert', warna: rows.length - tuntas ? 'merah' : 'ungu' }) + '</div>' +
      '<div class="grid g84"><div id="t-nilai"></div>' + kartu('Rata-rata per Mapel', Grafik.horizontal(Object.keys(mp).map(function (k) { var a = mp[k]; return { l: k, v: Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length) }; }), { maks: 100 }), { ikon: 'chart' }) + '</div>';
    Tabel.buat($('#t-nilai', ctx.el), {
      judul: 'Nilai ' + ((rows[0] || {})._nama || ''), ikon: 'award', data: rows, st: ctx.st.n = ctx.st.n || {}, ekspor: { nama: 'Nilai Asesmen' }, urutAwal: ['tanggal', -1], kunci: 'id',
      kolom: [{ k: 'tanggal', label: 'Tanggal', fmt: F.tgl }, { k: '_mapel', label: 'Mapel' }, { k: 'judul', label: 'Penilaian' }, { k: 'jenis', label: 'Jenis', fmt: function (v) { return lencana(v, 'biru'); } },
        { k: 'nilai', label: 'Nilai', angka: true, fmt: function (v, r) { return '<b style="color:' + (+v < +r.kkm ? 'var(--merah)' : 'var(--hijau-teks)') + '">' + esc(v) + '</b>'; } }, { k: 'kkm', label: 'KKM', angka: true }, { k: 'rata', label: 'Rata kelas', angka: true }],
      filter: [{ k: '_mapel', label: 'Mapel' }, { k: 'jenis', label: 'Jenis' }]
    });
  },
  guru: function (ctx, rows, pen) {
    var tulis = !!(pen && pen.penugasan.length);
    ctx.el.innerHTML = '<div id="t-asm"></div>';
    Tabel.buat($('#t-asm', ctx.el), {
      judul: 'Daftar Penilaian', ikon: 'award', data: rows, st: ctx.st.a = ctx.st.a || {}, ekspor: { nama: 'Daftar Asesmen' }, urutAwal: ['tanggal', -1],
      alat: tulis ? '<button class="btn emas kecil" data-aksi="baru">' + ik('plus', 'k') + ' Input Nilai</button>' : '',
      kolom: [{ k: 'tanggal', label: 'Tanggal', fmt: F.tgl }, { k: '_kelas', label: 'Kelas' }, { k: '_mapel', label: 'Mapel' }, { k: 'judul', label: 'Penilaian', fmt: function (v, r) { return '<b>' + esc(v) + '</b><div class="mini redup">' + esc(r.jenis) + '</div>'; } }, Sesi.punya('GR') ? null : { k: '_guru', label: 'Guru' },
        { k: 'rata', label: 'Rata-rata', angka: true, fmt: function (v, r) { return '<b style="color:' + (+v < +r.kkm ? 'var(--merah)' : 'var(--hijau-teks)') + '">' + esc(v) + '</b>'; } }, { k: 'tuntas', label: 'Tuntas', fmt: function (v, r) { return v + '/' + r.jumlah + ' <span class="mini redup">(KKM ' + r.kkm + ')</span>'; }, ekspor: function (r) { return r.tuntas + '/' + r.jumlah; } }],
      filter: [{ k: '_kelas', label: 'Kelas' }, { k: '_mapel', label: 'Mapel' }, { k: 'jenis', label: 'Jenis' }],
      aksi: function (r) { return '<button class="btn kecil" data-buka="' + esc(r.id) + '">' + ik(tulis ? 'edit' : 'eye', 'k') + (tulis ? ' Nilai' : ' Lihat') + '</button>'; },
      klik: function (r) { Asesmen.form(ctx, pen, r); }
    });
    ctx.on('click', '[data-buka]', function (e, b) { Asesmen.form(ctx, pen, rows.find(function (r) { return r.id === b.dataset.buka; })); });
    ctx.aksi('baru', function () { Asesmen.form(ctx, pen, null); });
  },
  form: function (ctx, pen, a) {
    var tulis = !!(pen && pen.penugasan.length) && (!a || Sesi.punya('SA') || a.NIP === (Sesi.me.nip || Sesi.me.ref));
    var opsi = pen ? pen.penugasan.map(function (p) { return [p.id_kelas + '|' + p.id_mapel, p.mapel + ' — ' + p.kelas]; }) : [];
    var nilai = a ? (typeof a.nilai === 'string' ? JSON.parse(a.nilai || '{}') : a.nilai || {}) : {};
    var m = UI.modal({ judul: a ? 'Penilaian · ' + a.judul : 'Input Nilai Baru', lebar: 'lebar', isi: '<form id="f-asm">' + UI.form([
      { k: 'pen', label: 'Kelas & mapel', tipe: 'pilih', kosong: false, wajib: true, opsi: a ? [[a.id_kelas + '|' + a.id_mapel, a._mapel + ' — ' + a._kelas]] : opsi },
      { k: 'jenis', label: 'Jenis penilaian', tipe: 'pilih', kosong: false, opsi: ['Formatif', 'Sumatif', 'Sumatif Tengah Semester', 'Sumatif Akhir Semester', 'Praktik', 'Proyek'] },
      { k: 'judul', label: 'Judul / materi', wajib: true }, { k: 'tanggal', label: 'Tanggal', tipe: 'tanggal', wajib: true }, { k: 'keterangan', label: 'Keterangan', penuh: true }], a ? { pen: a.id_kelas + '|' + a.id_mapel, jenis: a.jenis, judul: a.judul, tanggal: a.tanggal, keterangan: a.keterangan } : { tanggal: F.hariIni(), jenis: 'Formatif' }) + '</form>' +
      '<div class="baris antara" style="margin:16px 0 8px"><b>Nilai siswa (0–100)</b><span class="baris">' + (tulis ? '<button class="btn kecil" id="isi-semua">' + ik('edit', 'k') + ' Isi semua…</button><button class="btn kecil" id="impor-n">' + ik('excel', 'k') + ' Impor Excel</button>' : '') + '<button class="btn kecil" id="unduh-n">' + ik('download', 'k') + ' Excel</button></span></div><div id="daftar-n" class="tabel-bungkus"><div class="tengah" style="padding:20px"><span class="putar"></span></div></div>',
      kaki: (a && tulis ? '<button class="btn merah" id="hapus-asm" style="margin-right:auto">' + ik('trash', 'k') + ' Hapus</button>' : '') + '<button class="btn" data-tutup>Tutup</button>' + (tulis ? '<button class="btn emas" id="simpan-asm">' + ik('check', 'k') + ' Simpan Nilai</button>' : '') });
    var f = $('#f-asm', m.el), roster = [];
    if (!tulis) $$('input,select', f).forEach(function (e) { e.disabled = true; });
    var gambarRoster = function () {
      var k = $('[name=pen]', f).value.split('|');
      $('#daftar-n', m.el).innerHTML = '<div class="tengah" style="padding:20px"><span class="putar"></span></div>';
      (a && !tulis ? Promise.resolve(Object.keys(nilai).map(function (n) { return { NIS: n, nama: n }; })) : Q('asesmen.roster', { id_kelas: k[0], id_mapel: k[1] })).then(function (r) {
        roster = r;
        $('#daftar-n', m.el).innerHTML = '<table class="t"><thead><tr><th>No</th><th>NIS</th><th>Nama</th><th class="angka" style="width:120px">Nilai</th></tr></thead><tbody>' + r.map(function (s, i) { var v = nilai[s.NIS]; return '<tr><td>' + (i + 1) + '</td><td class="mono">' + esc(s.NIS) + '</td><td>' + esc(s.nama) + '</td><td class="angka"><input class="masukan" type="number" min="0" max="100" step="0.5" style="width:100px;text-align:right" data-nis="' + esc(s.NIS) + '" value="' + (v == null ? '' : esc(v)) + '"' + (tulis ? '' : ' disabled') + '></td></tr>'; }).join('') + '</tbody></table>';
      }, function (er) { $('#daftar-n', m.el).innerHTML = kosong(er.message, 'alert'); });
    };
    gambarRoster(); $('[name=pen]', f).onchange = function () { nilai = {}; gambarRoster(); };
    var bacaNilai = function () { var o = {}; $$('[data-nis]', m.el).forEach(function (i) { if (i.value !== '') o[i.dataset.nis] = Number(i.value); }); return o; };
    $('#unduh-n', m.el).onclick = function () { var n = bacaNilai(); XLSX.unduh('Nilai ' + ($('[name=judul]', f).value || 'asesmen') + '.xlsx', [{ nama: 'Nilai', baris: [['NIS', 'Nama', 'Nilai']].concat(roster.map(function (s) { return [s.NIS, s.nama, n[s.NIS] == null ? '' : n[s.NIS]]; })) }]); };
    if (!tulis) return;
    $('#isi-semua', m.el).onclick = function () { UI.konfirmasi('Isi nilai yang masih kosong dengan:', { judul: 'Isi Semua', ok: 'Isi', input: { label: 'Nilai (0–100)', wajib: true } }).then(function (v) { if (v === false || v === '') return; $$('[data-nis]', m.el).forEach(function (i) { if (i.value === '') i.value = v; }); }); };
    $('#impor-n', m.el).onclick = function () {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.xlsx,.csv';
      inp.onchange = function () { XLSX.baca(inp.files[0]).then(function (baris) { var o = XLSX.keObjek(baris), n = 0; o.forEach(function (r) { var nis = String(r.NIS || r.nis || '').trim(), v = r.Nilai != null ? r.Nilai : r.nilai; var e = nis && $('[data-nis="' + nis + '"]', m.el); if (e && v !== '' && v != null) { e.value = v; n++; } }); UI.toast(n + ' nilai terisi dari berkas.', 'sukses'); }, UI.galat); };
      inp.click();
    };
    var hp = $('#hapus-asm', m.el); if (hp) hp.onclick = function () { UI.konfirmasi('Hapus penilaian <b>' + esc(a.judul) + '</b> beserta seluruh nilainya?', { bahaya: true, ok: 'Hapus' }).then(function (y) { if (y) TS('asesmen.hapus', { id: a.id }, ctx).then(function () { m.tutup(); UI.toast('Penilaian dihapus.', 'sukses'); Router.muatUlang(); }, UI.galat); }); };
    $('#simpan-asm', m.el).onclick = function () {
      if (!UI.cekWajib(f)) return; var d = UI.bacaForm(f), k = d.pen.split('|'), n = bacaNilai();
      if (!Object.keys(n).length) return UI.toast('Isi minimal satu nilai.', 'galat');
      UI.sibuk(this, TS('asesmen.simpan', { id: a ? a.id : undefined, id_kelas: k[0], id_mapel: k[1], jenis: d.jenis, judul: d.judul, tanggal: d.tanggal, keterangan: d.keterangan, nilai: n }, ctx)).then(function () { m.tutup(); UI.toast('Nilai tersimpan.', 'sukses'); Router.muatUlang(); }, function (er) { UI.tampilGalat(f, er); if (er.fields) Object.keys(er.fields).forEach(function (nis) { var e = $('[data-nis="' + nis + '"]', m.el); if (e) e.style.borderColor = 'var(--merah)'; }); });
    };
  }
};
