'use strict';
// Gadio — bản web (PWA) cho iPhone. Phỏng theo bản Android (MainActivity + app.js), viết lại không cần cầu Java.
(function () {
  const PHIEN_BAN = '9 · web cho iPhone';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const man = $('#man'), mini = $('#mini'), baoEl = $('#bao'), hop = $('#hop');
  const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LA_HTTPS = location.protocol === 'https:';

  const sv = d => '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>';
  const IC = {
    lui: sv('<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
    sao: sv('<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1L3.2 9.2l6.1-.8z" fill="#E0A800" stroke="#C2185B" stroke-width="1"/>'),
    saoRong: sv('<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1L3.2 9.2l6.1-.8z" fill="none" stroke="#96727F" stroke-width="1.6"/>'),
    phat: sv('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),
    tam: sv('<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>'),
    lui30: sv('<path d="M11 6 4 12l7 6zM20 6l-7 6 7 6z" fill="currentColor"/>'),
    toi30: sv('<path d="M13 6l7 6-7 6zM4 6l7 6-7 6z" fill="currentColor"/>'),
    hen: sv('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="currentColor"/>'),
    menu: sv('<circle cx="12" cy="5.5" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="18.5" r="2" fill="currentColor"/>'),
    tim: sv('<circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
    lamMoi: sv('<path d="M19 8a8 8 0 1 0 1 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M20 3v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
    xoa: sv('<path d="M5 7h14M10 7V4.5h4V7M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'),
    but: sv('<path d="M4 20l1-4.5L15.5 5a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 7l3.5 3.5" stroke="currentColor" stroke-width="2"/>'),
    sang: sv('<circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
    song: sv('<path d="M2 12c2.5-5 4.5-5 7 0s4.5 5 7 0 4.5-5 6 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),
    len: sv('<path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
    xuong: sv('<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
    cong: sv('<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),
    khien: sv('<path d="M12 3l7 3v5.5c0 4.4-3 8.1-7 9.5-4-1.4-7-5.1-7-9.5V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.8 12.2l2.2 2.2 4.3-4.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
    hThu: sv('<rect x="3" y="5.5" width="18" height="13" rx="2.4" fill="none" stroke="#fff" stroke-width="2"/><path d="M3.8 7.2 12 13l8.2-5.8" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>'),
    hNghe: sv('<path d="M4.5 15.5v-3.2a7.5 7.5 0 0 1 15 0v3.2" fill="none" stroke="#fff" stroke-width="2.1"/><rect x="3" y="13.6" width="5" height="7.2" rx="1.8" fill="#fff"/><rect x="16" y="13.6" width="5" height="7.2" rx="1.8" fill="#fff"/>'),
    hSo: sv('<path d="M5 20v-6M10 20V9M15 20v-8M20 20V5" stroke="#fff" stroke-width="2.7" stroke-linecap="round"/>')
  };

  // ───────────── dữ liệu đài (ChuongTrinh.java) ─────────────
  const TEN_DAI = ['VOH', 'VOV', 'Capital', 'Heart', 'Classic FM', 'France Musique', 'WQXR', 'Swiss Classic'];
  const MO_TA_DAI = ['Đài Tiếng nói Nhân dân TP.HCM', 'Đài Tiếng nói Việt Nam', 'Hit Music · London', 'Feel Good · London',
    'Giao hưởng · London', 'Giao hưởng · Paris', 'Giao hưởng · New York', 'Giao hưởng · Zürich'];
  const HUY_DAI = ['VOH', 'VOV', 'CAP', 'HRT', 'CFM', 'FMU', 'WQXR', 'RSC'];
  const MAU_DAI = ['#E0705C', '#B9524A', '#4F86C6', '#E07A9E', '#6A5ACD', '#3E7C8C', '#8E6BB0', '#C0392B'];
  const THU_TU_VOH = ['FM 99.9', 'FM 95.6', 'FM 87.7', 'AM 610', 'FM 92-92.5'];
  const THU_TU_VOV = ['VOV.VN · Podcast mới mỗi ngày', 'VOV1 · Thời sự', 'VOV2 · Văn hoá – Xã hội', 'VOV5 · Người Việt muôn phương',
    'VOV Giao thông', 'Sách nói', 'Podcast', 'Âm nhạc', 'Chương trình khác'];
  const MAU_TG = ['#3E7C8C', '#8E6BB0', '#4F86C6', '#C0392B', '#6A5ACD', '#2E7D6B', '#A0522D', '#C2477F'];

  // KenhChon.java — mấy đài thế giới chọn sẵn
  const KENH_CHON = [
    { id: '01042cd5-5fa0-4667-a023-283cb8aafc92', ten: 'Top Hits', mo: 'Nhạc Mỹ mới, ngon hơn Spotify vì có biên tập viên chọn dùm kkkk', huy: 'US',
      urls: ['https://api.onlyhit.us/tophits', 'https://cdn.onlyhitsradio.net/tophits', 'http://api.onlyhit.us/tophits'] },
    { id: 'ae209b3a-d20a-48f2-b303-22d68e385bf4', ten: 'Absolut Relax', mo: 'Kênh tui thích nhất, vì nhạc vibe tích cực được lựa chọn qua đôi tai của biên tập viên âm nhạc', huy: 'DE',
      urls: ['https://absolut-relax.live-sm.absolutradio.de/absolut-relax/stream/aacp?maxvbr=3', 'https://absolut-relax.live-sm.absolutradio.de/absolut-relax',
        'https://edge19.live-sm.absolutradio.de/absolut-relax/stream/aacp'] },
    { id: 'd1a54d2e-623e-4970-ab11-35f7b56c5ec3', ten: 'Classic Vinyl HD', mo: 'Chỗ phát nhạc xưa Mỹ, tui ghiền lắm kkk', huy: 'US',
      urls: ['https://icecast.walmradio.com:8443/classic', 'http://icecast.walmradio.com:8000/classic'] },
    { id: '96225a38-0601-11e8-ae97-52543be04c81', ten: "1.FM - Otto's Baroque Music Radio", mo: 'Nhạc thính phòng cả ngày, bà bầu và trẻ em nghe càng tốt kkkk', huy: 'CH',
      urls: ['http://strm112.1.fm/baroque_mobile_mp3'] }
  ];

  // Ánh sáng (AnhSang.java)
  const AS_PHUT = [1, 2, 3, 5, 10, 15, 20, 30, 45, 60];
  const AS_TIENG = [['chuong', 'Chuông tỉnh thức'], ['giot', 'Giọt nước'], ['giotsuong', 'Giọt sương'], ['chim', 'Chim hót'],
    ['chimsom', 'Chim sớm'], ['kalimba', 'Kalimba'], ['kalimbasang', 'Kalimba sáng'], ['dango', 'Đàn gỗ'], ['danhac', 'Đàn hạc'],
    ['piano', 'Piano nhẹ'], ['hopnhac', 'Hộp nhạc'], ['chuonggio', 'Chuông gió'], ['sao', 'Sáo trúc'], ['song', 'Sóng biển êm'],
    ['binhminh', 'Bình minh'], ['baotin', 'Báo tin'], ['tich', 'Tích nhẹ'], ['chuongbat', 'Chuông bát']];
  const tepTieng = m => m === 'chuong' ? 'am/anhsang/chuong.m4a' : 'am/tiengbao/' + m + '.m4a';

  // ───────────── lưu trên máy (localStorage) ─────────────
  const KHOA_KHO = 'gadio.v1';
  const MAC_DINH = () => ({
    thuTu: [0, 1, 4, 5, 6, 7, 2, 3], yt: {}, tg: [], gc: [], so: {}, nghe: {}, vt: {}, gan: null, chaoDa: [],
    as: { bat: true, phut: 5, chuong: true, tieng: 'chuong', tat: {} },
    on: { bat: false, loai: 2, nhip: 10, am: 40 }
  });
  let K = MAC_DINH();
  try {
    const c = JSON.parse(localStorage.getItem(KHOA_KHO) || '{}');
    K = Object.assign(K, c);
    K.as = Object.assign(MAC_DINH().as, c.as || {});
    K.on = Object.assign(MAC_DINH().on, c.on || {});
  } catch (x) { }
  let henLuu = 0;
  const luu = () => { clearTimeout(henLuu); henLuu = setTimeout(luuNgay, 400); };
  const luuNgay = () => { try { localStorage.setItem(KHOA_KHO, JSON.stringify(K)); } catch (x) { } };

  // ───────────── tiện ích ─────────────
  const CO_DAU = 'àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ';
  const KHONG_DAU = 'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd';
  const boDau = s => Array.from(String(s || '').normalize('NFC').toLowerCase()).map(c => { const k = CO_DAU.indexOf(c); return k >= 0 ? KHONG_DAU[k] : c; }).join('');
  const gon = s => String(s || '').replace(/\s+/g, ' ').trim();
  const giaiMa = s => { const t = document.createElement('textarea'); t.innerHTML = String(s || ''); return t.value; };
  const gio = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
  const ngayHien = n => n && n.length >= 10 ? n.slice(8, 10) + '/' + n.slice(5, 7) + '/' + n.slice(0, 4) : '';
  const homNay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const phutChu = s => { s = Math.round(s / 60); return s < 60 ? s + ' phút' : Math.floor(s / 60) + ' giờ ' + (s % 60 ? s % 60 + ' phút' : ''); };
  const maTuSlug = slug => { slug = String(slug || '').split('?')[0].replace(/\.html$/, ''); const g = slug.lastIndexOf('-'); return g >= 0 ? slug.slice(g + 1) : ''; };
  const bam = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h & 0x7fffffff; };

  let henBao = 0;
  function bao(s) {
    baoEl.textContent = s; baoEl.classList.add('hien');
    clearTimeout(henBao); henBao = setTimeout(() => baoEl.classList.remove('hien'), 2600);
  }

  function loiMang(x) {
    if (x && x.name === 'TypeError') return 'Trình duyệt không đọc được máy chủ này. Có thể đang mất mạng, hoặc máy chủ không cho trang web khác đọc dữ liệu (CORS).';
    return 'Lỗi: ' + ((x && x.message) || x);
  }
  async function layChu(url) {
    const r = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache' });
    if (!r.ok) throw new Error('máy chủ trả mã ' + r.status);
    return r.text();
  }
  const layJson = async url => JSON.parse(await layChu(url));

  // ───────────── kênh trực tiếp ─────────────
  const KENH = {};
  (window.KENH || []).forEach(k => { k.huy = HUY_DAI[k.d]; k.mau = MAU_DAI[k.d]; KENH[k.id] = k; });
  KENH_CHON.forEach(k => { k.d = 8; k.chon = true; k.mau = MAU_TG[bam(k.id) % MAU_TG.length]; KENH[k.id] = k; });
  (K.tg || []).forEach(k => { k.d = 8; KENH[k.id] = k; });
  const kenhCuaDai = d => (window.KENH || []).filter(k => k.d === d).map(k => KENH[k.id]);
  const diaChi = k => { const ok = (k.urls || []).filter(u => !LA_HTTPS || u.startsWith('https://')); return ok; };

  // ───────────── danh sách show (DsShow.java) ─────────────
  const DS_SHOW = [null, null, null, null, null, null, null, null];
  const NGUON_SHOW = ['', '', '', '', '', '', '', ''];
  const SHOW = {};
  function docTepShow(s) {
    const v = [];
    String(s || '').split('\n').forEach(d => {
      if (!d || d[0] === '#') return;
      const f = d.split('\t');
      if (f.length < 4 || !f[3]) return;
      const dai = parseInt(f[0], 10), id = parseInt(f[1], 10);
      if (!(dai >= 0 && dai < 8) || isNaN(id)) return;
      v.push({ d: dai, id, kenh: f[2] || '', ten: f[3], guid: f[4] || '', trang: (f[5] || '').trim() });
    });
    return v;
  }
  function xepShow(v, dai) {
    const nhom = (dai === 0 ? THU_TU_VOH : THU_TU_VOV).slice();
    v.forEach(c => { if (nhom.indexOf(c.kenh) < 0) nhom.push(c.kenh); });
    const khoa = c => String.fromCharCode(65 + nhom.indexOf(c.kenh)) + (c.ten.startsWith('Tất cả ') ? '0' : '1') + boDau(c.ten);
    return v.sort((a, b) => khoa(a) < khoa(b) ? -1 : khoa(a) > khoa(b) ? 1 : 0);
  }
  function datDs(dai, v, nguon) { DS_SHOW[dai] = v; NGUON_SHOW[dai] = nguon; v.forEach(c => { SHOW[c.id] = c; }); }
  let napShowXong = null;
  function napShow() {
    if (napShowXong) return napShowXong;
    napShowXong = Promise.all(['show-voh.txt', 'show-vov.txt', 'show-ngoai.txt'].map(t => layChu('du/' + t).catch(() => ''))).then(([voh, vov, ngoai]) => {
      const luuMoi = d => { try { return JSON.parse(localStorage.getItem('gadio.show.' + d) || 'null'); } catch (x) { return null; } };
      [[0, voh], [1, vov]].forEach(([d, s]) => {
        const m = luuMoi(d);
        if (m && m.ds && m.ds.length) datDs(d, m.ds, 'mới tải từ đài lúc ' + new Date(m.luc).toLocaleString('vi-VN'));
        else datDs(d, docTepShow(s), 'bản sẵn trong app');
      });
      const ng = docTepShow(ngoai);
      for (let d = 2; d < 8; d++) datDs(d, ng.filter(c => c.d === d), 'podcast chọn sẵn trong app');
    });
    return napShowXong;
  }

  // ───────────── lấy tập (TaiVoh.java, VohApi, VovApi, VovPlus, RssApi) ─────────────
  const VOH = 'https://api5.voh.com.vn';
  const VP = 'https://vov-api.vov.vn';
  const VP_KENH = [['vovvn', 'VOV.VN', 'VOV.VN · Podcast mới mỗi ngày'], ['vov1', 'VOV1', 'VOV1 · Thời sự'],
    ['vov2', 'VOV2', 'VOV2 · Văn hoá – Xã hội'], ['vov5', 'VOV5', 'VOV5 · Người Việt muôn phương']];
  const VP_MUC = { 'tram-sac-cam-xuc': 'Trạm sạc cảm xúc', 'nhip-song-24h': 'Nhịp sống 24h', 'chill-the-thao': 'Chill thể thao',
    'nguoi-viet-muon-phuong': 'Người Việt muôn phương', 'viet-kieu-vov': 'Việt kiều VOV', 'ke-chuyen-cho-be': 'Kể chuyện cho bé',
    'ban-tin-van-hoa': 'Bản tin văn hoá', 'beat-the-rush': 'Beat the Rush', 'doc-truyen-dem-khuya': 'Đọc truyện đêm khuya',
    'cua-so-tinh-yeu': 'Cửa sổ tình yêu', 'cau-chuyen-thoi-su': 'Câu chuyện thời sự', 'hat-giong-tam-hon': 'Hạt giống tâm hồn',
    'bai-ca-di-cung-nam-thang': 'Bài ca đi cùng năm tháng' };

  async function vohTrang(ct, p) {
    let g;
    try { g = await layJson(VOH + '/api/Radios/GetProgramDetail?categoryIdNew=' + ct.id + '&page=' + p); }
    catch (x) { if (!ct.guid) throw x; g = await layJson(VOH + '/api/Radios/GetProgramDetail?categoryUniqId=' + encodeURIComponent(ct.guid) + '&page=' + p); }
    if (!g || g.succeeded !== true) throw new Error('VOH báo không lấy được danh sách tập');
    const dt = g.data || {}, cat = dt.category || {}, rl = dt.radioList || {};
    const maNhom = cat.id || '';
    const taps = (rl.data || []).filter(x => !maNhom || !x.categoryId || x.categoryId === maNhom)
      .map(x => ({ u: maTuSlug(x.slug), t: gon(x.title), ngay: x.broadcastTime || '', giay: x.duration || 0 }))
      .filter(t => t.u && t.t);
    return { taps, trang: rl.currentPage || p, tong: rl.totalPages || 1, tongTap: rl.totalCount || taps.length };
  }

  const vpDem = {};
  function gioVn(utc) {
    if (!utc || utc.length < 19) return utc || '';
    const d = new Date(Date.parse(utc.slice(0, 19) + 'Z') + 7 * 3600000);
    return isNaN(d) ? utc.slice(0, 19) : d.toISOString().slice(0, 19);
  }
  function khoaVp(x, kenh) {
    if (kenh === 'vovvn') { let k = ''; (x.category_sub || []).forEach(o => { if (typeof o === 'string' && o.toUpperCase() !== 'PODCAST') k = o.trim(); }); return k; }
    const sm = x.sm_url || '', p = sm.indexOf('/podcast/');
    if (p < 0) return '';
    const sau = sm.slice(p + 9), g = sau.indexOf('/');
    return g > 0 ? sau.slice(0, g) : '';
  }
  async function vpTrang(kenh, p) {
    const k = kenh + ':' + p, c = vpDem[k];
    if (c && Date.now() - c.luc < 600000) return c;
    const g = await layJson(VP + '/api/podcast?chanel=' + encodeURIComponent(kenh) + '&page=' + p + '&limit=20');
    const ds = [];
    (g.data || []).forEach(x => {
      const url = x.audio_url || '', sm = x.sm_url || '';
      if (!url.toLowerCase().endsWith('.mp3') || sm.indexOf('/video/') >= 0) return;
      const t = gon(giaiMa(x.tm_X3b_vi_title || ''));
      if (!t) return;
      ds.push({ tap: { u: 'podvp' + kenh + (x.its_nid || 0), t, ngay: gioVn(x.ds_published_date || ''), giay: Math.floor((x.duration || 0) / 1000), url }, khoa: khoaVp(x, kenh) });
    });
    const r = { luc: Date.now(), ds, tong: (g.pagination && g.pagination.totalPages) || 0 };
    vpDem[k] = r;
    return r;
  }
  async function vpTap(ct) {
    const s = ct.trang.slice(8), g = s.indexOf(':');
    const kenh = g < 0 ? s : s.slice(0, g), khoa = g < 0 ? '' : s.slice(g + 1);
    const taps = [], da = {};
    let loi = null;
    for (let p = 1; p <= 15; p++) {
      let r;
      try { r = await vpTrang(kenh, p); } catch (x) { loi = x; break; }
      r.ds.forEach(x => { if (khoa && khoa !== x.khoa) return; if (da[x.tap.u]) return; da[x.tap.u] = 1; taps.push(x.tap); });
      if (taps.length >= 40 || p >= r.tong) break;
    }
    if (!taps.length) { if (loi) throw loi; throw new Error('chương trình này chưa có tập mới'); }
    return { taps, trang: 1, tong: 1, tongTap: taps.length };
  }

  async function vovHtmlTap(ct) {
    const h = await layChu('https://vovlive.vn' + ct.trang);
    const taps = [], da = {};
    const lay = (the, ten) => { const m = the.match(new RegExp('\\s' + ten + '="([^"]*)"')); return m ? giaiMa(m[1]) : ''; };
    (h.match(/<[^<>]*data-source="[^"]*"[^<>]*>/g) || []).forEach(the => {
      const src = lay(the, 'data-source');
      if (src.indexOf('.mp3') < 0) return;
      const id = lay(the, 'data-id'), u = 'vov' + (id || bam(src));
      if (da[u]) return; da[u] = 1;
      const m = src.match(/\/audios\/(\d{4})\/(\d{2})\/(\d{2})/);
      taps.push({ u, t: gon(lay(the, 'data-title')) || '(không tên)', url: src, ngay: m ? m[1] + '-' + m[2] + '-' + m[3] + 'T00:00:00' : '', giay: 0 });
    });
    if (!taps.length) throw new Error('trang show VOV không có tập nào');
    return { taps, trang: 1, tong: 1, tongTap: taps.length };
  }

  const THANG = 'JanFebMarAprMayJunJulAugSepOctNovDec';
  function ngayRss(s) {
    const m = String(s || '').match(/(\d{1,2})\s+(\w{3})\w*\s+(\d{4})\s+(\d{2}:\d{2}:\d{2})?/);
    if (!m) return '';
    const th = THANG.indexOf(m[2]) / 3 + 1;
    return th > 0 ? m[3] + '-' + String(th).padStart(2, '0') + '-' + m[1].padStart(2, '0') + 'T' + (m[4] || '00:00:00') : '';
  }
  async function rssTap(ct) {
    const x = new DOMParser().parseFromString(await layChu(ct.trang), 'application/xml');
    const taps = [], da = {};
    const the = (it, ten) => { const n = it.getElementsByTagName(ten)[0]; return n ? gon(n.textContent) : ''; };
    Array.from(x.getElementsByTagName('item')).forEach(it => {
      const en = it.getElementsByTagName('enclosure')[0];
      const url = en ? en.getAttribute('url') || '' : '';
      if (!url) return;
      const kieu = url.toLowerCase().split('?')[0], loai = en.getAttribute('type') || '';
      if (/\.(m4a|mp4|aac)$/.test(kieu)) return;
      if (!(kieu.endsWith('.mp3') || loai.indexOf('audio/mpeg') >= 0)) return;
      const guid = the(it, 'guid') || url, u = 'pod' + bam(guid).toString(36);
      if (da[u]) return; da[u] = 1;
      const tl = the(it, 'itunes:duration');
      const giay = tl ? tl.split(':').reduce((a, b) => a * 60 + (parseInt(b, 10) || 0), 0) : 0;
      taps.push({ u, t: the(it, 'title') || '(không tên)', url: LA_HTTPS ? url.replace(/^http:\/\//, 'https://') : url, ngay: ngayRss(the(it, 'pubDate')), giay });
    });
    if (!taps.length) throw new Error('podcast không có tập nghe được');
    return { taps, trang: 1, tong: 1, tongTap: taps.length };
  }

  function layTrang(ct, p) {
    if (ct.d === 1 && ct.trang.startsWith('vovplus:')) return vpTap(ct);
    if (ct.d === 1) return vovHtmlTap(ct);
    if (ct.d > 1) return rssTap(ct);
    return vohTrang(ct, p);
  }
  async function layAudio(tap) {
    if (tap.url) return tap.url;
    const g = await layJson(VOH + '/api/Radios/GetRadioDetail?uniqId=' + encodeURIComponent(tap.u));
    const d = (g && g.data && g.data.radioDetail) || {};
    if (d.uniqId && d.uniqId !== tap.u) throw new Error('VOH trả nhầm tập — thử lại sau');
    const au = String(d.audioUrl || '').trim();
    if (!au) throw new Error('Tập này VOH chưa có tệp nghe');
    return au;
  }

  // danh sách tập đang xem theo show
  const TAP = {};
  async function moShowTai(id, them) {
    const ct = SHOW[id];
    if (!ct) return;
    const o = TAP[id] || (TAP[id] = { taps: [], trang: 0, tong: 1, tongTap: 0 });
    if (o.dangTai) return;
    o.dangTai = true; o.loi = '';
    veLai();
    try {
      const p = them ? o.trang + 1 : 1;
      const r = await layTrang(ct, p);
      if (!them) o.taps = [];
      const da = {}; o.taps.forEach(t => { da[t.u] = 1; });
      r.taps.forEach(t => { if (!da[t.u]) o.taps.push(t); });
      o.trang = r.trang; o.tong = r.tong; o.tongTap = r.tongTap; o.luc = Date.now();
    } catch (x) { o.loi = loiMang(x); }
    o.dangTai = false;
    veLai();
  }

  // làm mới danh sách show từ đài
  const dangLamMoi = {};
  async function lamMoiDai(d) {
    if (dangLamMoi[d]) return;
    dangLamMoi[d] = true; veLai();
    try {
      let v = [];
      if (d === 0) {
        const g = await layJson(VOH + '/api/Radios/GetProgramData');
        if (!g || g.succeeded !== true) throw new Error('VOH báo không lấy được danh sách show');
        const da = {};
        ((g.data && g.data.categoryList) || []).forEach(x => {
          const m = String(x.slugUsed || '').match(/(\d{9})(\.html)?$/);
          const id = m ? parseInt(m[1], 10) : -1, ten = gon(x.title);
          if (id <= 0 || !ten || da[id]) return; da[id] = 1;
          v.push({ d: 0, id, kenh: gon(x.chanel && x.chanel.titleAcronym) || 'Khác', ten, guid: maTuSlug(x.slug), trang: '' });
        });
        if (!v.length) throw new Error('VOH trả danh sách show rỗng');
      } else {
        const da = {}; let duoc = 0;
        const hn = new Date(Date.now() + 7 * 3600000), nguong = new Date(hn - 45 * 86400000).toISOString().slice(0, 10);
        const maShow = tr => 300000000 + bam(tr) % 100000000;
        for (const [kenh, tenK, nhom] of VP_KENH) {
          try {
            const tap = [];
            for (let p = 1; p <= 6; p++) { const r = await vpTrang(kenh, p); tap.push(...r.ds); if (p >= r.tong) break; }
            if (!tap.length) continue;
            duoc++;
            const tr0 = 'vovplus:' + kenh + ':';
            if (!da[maShow(tr0)]) { da[maShow(tr0)] = 1; v.push({ d: 1, id: maShow(tr0), kenh: nhom, ten: 'Tất cả podcast ' + tenK, guid: '', trang: tr0 }); }
            const dem = {}, moi = {}, thuTu = [];
            tap.forEach(x => { if (!x.khoa) return; if (!dem[x.khoa]) { dem[x.khoa] = 0; thuTu.push(x.khoa); } dem[x.khoa]++; if (!moi[x.khoa] || x.tap.ngay > moi[x.khoa]) moi[x.khoa] = x.tap.ngay; });
            thuTu.forEach(k => {
              if (dem[k] < 3 || moi[k].slice(0, 10) < nguong) return;
              const tr = 'vovplus:' + kenh + ':' + k, id = maShow(tr);
              if (da[id]) return; da[id] = 1;
              const ten = VP_MUC[k] || (k.indexOf('-') < 0 ? k : k.charAt(0).toUpperCase() + k.slice(1).replace(/-/g, ' '));
              v.push({ d: 1, id, kenh: nhom, ten, guid: '', trang: tr });
            });
          } catch (x) { /* giữ phần đọc được */ }
        }
        if (!duoc) throw new Error('không đọc được VOV+');
        const san = docTepShow(await layChu('du/show-vov.txt'));
        san.forEach(c => { if (!c.trang.startsWith('vovplus:') && !da[c.id]) { da[c.id] = 1; v.push(c); } });
      }
      v = xepShow(v, d);
      datDs(d, v, 'mới tải từ đài lúc ' + new Date().toLocaleString('vi-VN'));
      try { localStorage.setItem('gadio.show.' + d, JSON.stringify({ luc: Date.now(), ds: v })); } catch (x) { }
      bao('Đã cập nhật ' + v.length + ' show');
    } catch (x) { bao(loiMang(x)); }
    dangLamMoi[d] = false; veLai();
  }

  // ───────────── trình phát ─────────────
  const au = new Audio();
  au.preload = 'auto';
  au.setAttribute('playsinline', '');
  au.setAttribute('x-webkit-airplay', 'allow');
  let N = null;        // đang nghe: {loai:'live'|'tap'|'thu', khoa, ten, mo, huy, mau, urls, i, ...}
  let trangThai = '';
  let sang = null;      // đang chen câu Ánh sáng
  let doiNguon = false;
  let daMoKhoa = false;

  // iOS chỉ cho phát sau một cú chạm: phát lặng một lần để "mở khoá" thẻ audio, về sau đổi nguồn vẫn phát được
  function moKhoaAm() {
    if (daMoKhoa) return;
    daMoKhoa = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (x) { }
    if (!au.src) { au.src = 'am/lang.m4a'; au.play().then(() => { if (!N) au.pause(); }).catch(() => { daMoKhoa = false; }); }
  }

  function datNguon(url, tu) {
    doiNguon = true;
    au.src = url;
    if (tu) N.cho = tu;
    const p = au.play();
    if (p) p.then(() => { doiNguon = false; }).catch(x => { doiNguon = false; if (x && x.name === 'NotAllowedError') { trangThai = 'Chạm nút phát để nghe'; veLai(); } });
  }

  function phatKenh(id) {
    const k = KENH[id];
    if (!k) return;
    const urls = diaChi(k);
    if (!urls.length) { bao('Đài này chỉ có luồng http — bản web (https) không mở được'); return; }
    huySang();
    N = { loai: 'live', khoa: 'k' + id, id, d: k.d, ten: k.ten, mo: k.mo, huy: k.huy || HUY_DAI[k.d] || 'WEB', mau: k.mau, urls, i: 0 };
    trangThai = 'Đang nạp…';
    datNguon(urls[0]);
    batDauNghe();
  }

  async function phatTap(showId, u) {
    const ct = SHOW[showId], o = TAP[showId];
    const tap = o && o.taps.find(t => t.u === u);
    if (!ct || !tap) return;
    huySang();
    N = { loai: 'tap', khoa: 's' + showId, showId, u, ten: tap.t, mo: (ct.d === 0 ? 'VOH ' + ct.kenh : TEN_DAI[ct.d]) + ' · ' + ct.ten,
      huy: HUY_DAI[ct.d], mau: MAU_DAI[ct.d], urls: [], i: 0, tap };
    trangThai = 'Đang hỏi đài tệp nghe…';
    batDauNghe();
    try {
      const url = await layAudio(tap);
      if (!N || N.u !== u) return;
      N.urls = [url];
      if (LA_HTTPS && url.startsWith('http://')) N.urls = [url.replace(/^http:/, 'https:')];
      trangThai = 'Đang nạp…';
      const vt = K.vt[u];
      datNguon(N.urls[0], vt && vt > 5 ? vt - 3 : 0);
    } catch (x) { trangThai = loiMang(x); veLai(); }
  }

  function phatThu(tu) {
    huySang();
    N = { loai: 'thu', khoa: 'thu', ten: 'Một Lá Thư', mo: 'Gadio · Chốn thương mình', huy: 'THƯ', mau: '#9B2C22', urls: ['am/thu/mot-la-thu.m4a'], i: 0 };
    trangThai = 'Đang nạp…';
    datNguon(N.urls[0], tu != null ? tu : (K.vt.thu > 3 ? K.vt.thu : 0));
    batDauNghe(true);
  }

  function batDauNghe(khongVeMan) {
    K.gan = N.loai === 'live' ? { loai: 'live', id: N.id } : N.loai === 'tap' ? { loai: 'tap', showId: N.showId, u: N.u, tap: N.tap } : { loai: 'thu' };
    luu();
    capMS();
    if (!khongVeMan && hienTai().ten !== 'phat') di('phat'); else veLai();
    veMini();
  }

  function batTat() {
    if (!N) { tiepGan(); return; }
    if (sang) { if (au.paused) au.play().catch(() => { }); else au.pause(); return; }
    if (N.hong) { N.hong = false; N.i = 0; if (N.urls.length) datNguon(N.urls[0], N.loai === 'live' ? 0 : au.currentTime); return; }
    if (au.paused) {
      if (N.loai === 'live' && N.urls.length) datNguon(N.urls[N.i]); // trực tiếp: nối lại cho đúng giờ
      else au.play().catch(() => { });
    } else au.pause();
  }
  function tiepGan() {
    const g = K.gan;
    if (!g) return;
    if (g.loai === 'live') phatKenh(g.id);
    else if (g.loai === 'thu') phatThu();
    else if (g.tap) { TAP[g.showId] = TAP[g.showId] || { taps: [g.tap], trang: 0, tong: 1 }; if (!TAP[g.showId].taps.find(t => t.u === g.u)) TAP[g.showId].taps.push(g.tap); napShow().then(() => phatTap(g.showId, g.u)); }
  }
  function tua(s) { if (N && N.loai !== 'live' && !sang && isFinite(au.duration)) au.currentTime = Math.max(0, Math.min(au.duration - 1, au.currentTime + s)); }

  au.addEventListener('loadedmetadata', () => { if (N && N.cho && !sang) { try { au.currentTime = N.cho; } catch (x) { } N.cho = 0; } });
  au.addEventListener('playing', () => { if (N) N.hong = false; if (sang) return; trangThai = N && N.loai === 'live' ? 'Đang phát trực tiếp' : 'Đang phát'; if (K.on.bat) batOn(); capMSTrangThai(); veNhe(); });
  au.addEventListener('waiting', () => { if (!sang && N) { trangThai = 'Đang nạp…'; veNhe(); } });
  au.addEventListener('pause', () => {
    if (sang || doiNguon || !N || N.hong) return;
    trangThai = 'Tạm dừng'; luuViTri(true);
    if (ON.dangChay() && !thuOn) ON.tat();
    capMSTrangThai(); veNhe();
  });
  au.addEventListener('error', () => {
    if (!N || !au.src || au.src.endsWith('am/lang.m4a')) return;
    if (sang) { xongSang(); return; }
    if (N.i < N.urls.length - 1) { N.i++; trangThai = 'Thử đường khác…'; datNguon(N.urls[N.i], N.loai === 'live' ? 0 : au.currentTime); return; }
    N.hong = true; try { au.pause(); } catch (x) { }
    trangThai = 'Không mở được luồng này. Thử lại sau, hoặc đài đã đổi địa chỉ.';
    veNhe();
  });
  au.addEventListener('ended', () => {
    if (sang) { tiepSang(); return; }
    if (!N) return;
    if (N.loai === 'tap') { delete K.vt[N.u]; luu(); }
    if (N.loai === 'thu') { K.vt.thu = 0; luu(); }
    trangThai = 'Hết tập — Gadio không tự phát tập khác';
    if (hen && hen.hetTap) ketThucHen();
    if (ON.dangChay()) ON.tat();
    veNhe();
  });
  au.addEventListener('timeupdate', () => nhip());

  let lucTruoc = 0, demLuu = 0;
  function nhip() {
    const bay = performance.now(), dt = lucTruoc ? Math.min(2, (bay - lucTruoc) / 1000) : 0;
    lucTruoc = bay;
    if (!N || au.paused) return;
    if (!sang) {
      const ng = homNay();
      K.so[ng] = (K.so[ng] || 0) + dt;
      const t = K.nghe[N.khoa] || (K.nghe[N.khoa] = { ten: N.loai === 'tap' ? SHOW[N.showId] && SHOW[N.showId].ten || N.ten : N.ten, giay: 0 });
      t.giay += dt;
      if (N.loai !== 'thu' && K.as.bat) {
        N.demSang = (N.demSang || 0) + dt;
        if (N.demSang >= K.as.phut * 60) chenSang();
      }
      if ((demLuu += dt) > 5) { demLuu = 0; luuViTri(); }
      if (N.loai !== 'live' && 'setPositionState' in (navigator.mediaSession || {}) && isFinite(au.duration)) {
        try { navigator.mediaSession.setPositionState({ duration: au.duration, position: Math.min(au.currentTime, au.duration), playbackRate: 1 }); } catch (x) { }
      }
    }
    kiemHen();
    veNhe();
  }
  function luuViTri(ngay) {
    if (!N || sang) return;
    if (N.loai === 'tap' && isFinite(au.duration) && au.duration > 60) {
      if (au.currentTime > 10 && au.currentTime < au.duration - 20) K.vt[N.u] = Math.floor(au.currentTime); else delete K.vt[N.u];
    }
    if (N.loai === 'thu') K.vt.thu = Math.floor(au.currentTime);
    if (ngay) luuNgay(); else luu();
  }

  // ───────────── Ánh sáng xen giữa lúc nghe ─────────────
  let CAU = [];
  let hangCau = [];
  layChu('du/cau.txt').then(s => {
    CAU = s.split('\n').filter(d => d && d[0] !== '#').map(d => { const f = d.split('\t'); return { ma: f[0], ms: +f[1] || 0, chu: f[2] || '' }; }).filter(c => c.ma);
  }).catch(() => { });
  function chonCau() {
    const ok = CAU.filter(c => !K.as.tat[c.ma]);
    if (!ok.length) return null;
    hangCau = hangCau.filter(m => ok.some(c => c.ma === m));
    if (!hangCau.length) { hangCau = ok.map(c => c.ma); for (let i = hangCau.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [hangCau[i], hangCau[j]] = [hangCau[j], hangCau[i]]; } }
    const ma = hangCau.shift();
    return ok.find(c => c.ma === ma);
  }
  function chenSang(cauEp) {
    if (!N || sang) return;
    const cau = cauEp || chonCau();
    N.demSang = 0;
    if (!cau) return;
    sang = { cau, url: N.urls[N.i], t: N.loai === 'tap' ? au.currentTime : 0, hang: (K.as.chuong ? [tepTieng(K.as.tieng)] : []).concat(['am/anhsang/' + cau.ma + '.m4a']) };
    trangThai = 'Ánh sáng';
    capMS();
    veLai();
    tiepSang();
  }
  function tiepSang() {
    if (!sang) return;
    const u = sang.hang.shift();
    if (!u) { xongSang(); return; }
    doiNguon = true;
    au.src = u;
    au.play().then(() => { doiNguon = false; }).catch(() => { doiNguon = false; xongSang(); });
  }
  function xongSang() {
    const s = sang;
    sang = null;
    if (!s || !N) return;
    trangThai = 'Đang nạp…';
    capMS();
    datNguon(s.url, s.t);
    veLai();
  }
  function huySang() { sang = null; }

  // ───────────── tiếng ồn song song ─────────────
  let thuOn = false;
  function batOn() { try { ON.bat(K.on.loai, K.on.nhip, K.on.am); } catch (x) { } }

  // ───────────── hẹn giờ tắt (HenTat.java) ─────────────
  let hen = null;
  function datHen(phut) {
    if (phut === 0) { hen = null; bao('Đã bỏ hẹn giờ'); }
    else if (phut < 0) { hen = { hetTap: true }; bao('Sẽ tắt khi hết tập'); }
    else { hen = { den: Date.now() + phut * 60000 }; bao('Sẽ tắt sau ' + phut + ' phút'); }
    veLai();
  }
  function kiemHen() { if (hen && hen.den && Date.now() >= hen.den) ketThucHen(); }
  function ketThucHen() {
    hen = null; huySang();
    au.pause(); ON.tat();
    trangThai = 'Đã tắt theo hẹn giờ';
    bao('Đã tắt theo hẹn giờ. Ngủ ngon nhen.');
    veLai();
  }
  setInterval(() => { kiemHen(); if (hen && hen.den && hienTai().ten === 'phat') veNhe(); }, 1000);

  // ───────────── màn hình khoá / Dynamic Island (Media Session) ─────────────
  const MS = 'mediaSession' in navigator ? navigator.mediaSession : null;
  function capMS() {
    if (!MS || !N) return;
    try {
      MS.metadata = new MediaMetadata({
        title: sang ? 'Ánh sáng' : N.ten,
        artist: sang ? sang.cau.chu.slice(0, 120) : N.mo,
        album: 'Gadio',
        artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }]
      });
    } catch (x) { }
    const live = N.loai === 'live';
    const dat = (a, f) => { try { MS.setActionHandler(a, f); } catch (x) { } };
    dat('play', () => batTat());
    dat('pause', () => { if (!au.paused) au.pause(); });
    dat('stop', () => au.pause());
    dat('seekbackward', live ? null : () => tua(-30));
    dat('seekforward', live ? null : () => tua(30));
    dat('seekto', live ? null : d => { if (!sang && d && d.seekTime != null) au.currentTime = d.seekTime; });
    dat('previoustrack', live ? () => doiKenh(-1) : null);
    dat('nexttrack', live ? () => doiKenh(1) : null);
  }
  function capMSTrangThai() { if (MS) try { MS.playbackState = au.paused ? 'paused' : 'playing'; } catch (x) { } }
  function doiKenh(b) {
    if (!N || N.loai !== 'live') return;
    const ds = N.d === 8 ? dsTheGioi() : kenhCuaDai(N.d);
    const i = ds.findIndex(k => k.id === N.id);
    if (i < 0 || ds.length < 2) return;
    phatKenh(ds[(i + b + ds.length) % ds.length].id);
  }

  // ───────────── điều hướng ─────────────
  let stack = [{ ten: 'chinh' }];
  const hienTai = () => stack[stack.length - 1];
  function di(ten, tham) {
    hienTai().cuon = window.scrollY;
    stack.push(Object.assign({ ten }, tham || {}));
    history.pushState({ n: stack.length }, '');
    ve(true);
  }
  function lui() {
    if (!hop.classList.contains('an')) { dongHop(); return; }
    if (stack.length > 1) { stack.pop(); ve(false, hienTai().cuon || 0); }
  }
  window.addEventListener('popstate', () => { if (stack.length > 1) lui(); });
  function veChinh() { stack = [{ ten: 'chinh' }]; ve(true); }

  const dau = (tieuDe, coLui, phai) => '<header class="dau">' + (coLui ? '<button class="nut-dau" data-hd="lui" aria-label="Quay lại">' + IC.lui + '</button>' : '')
    + '<h1>' + tieuDe + '</h1>' + (phai || '') + '</header>';
  const muc = (t, phai) => '<div class="muc"><span>' + t + '</span>' + (phai || '') + '</div>';
  function dong(o) {
    const data = Object.entries(o.data || {}).map(([k, v]) => ' data-' + k + '="' + e(v) + '"').join('');
    return '<div class="dong' + (o.dang ? ' dang' : '') + (o.lop ? ' ' + o.lop : '') + '" role="button" tabindex="0" data-hd="' + o.hd + '"' + data + '>'
      + '<span class="huy" data-mau="' + e(o.mau || '#E2709E') + '">' + (o.ic || e(o.huy || '')) + '</span>'
      + '<span class="giua"><span class="t1">' + e(o.t1) + '</span>' + (o.t2 ? '<span class="t2">' + e(o.t2) + '</span>' : '') + '</span>'
      + (o.phai ? '<span class="phai' + (o.live ? ' live' : '') + '">' + e(o.phai) + '</span>' : '')
      + (o.them || '') + '</div>';
  }
  const nutSao = (khoa, them) => '<button class="sao-nut" data-hd="sao" data-khoa="' + e(khoa) + '"' + (them || '') + ' aria-label="Yêu thích">' + (K.yt[khoa] ? IC.sao : IC.saoRong) + '</button>';
  function toMau(r) { $$('[data-mau]', r).forEach(x => { x.style.background = x.dataset.mau; }); }

  function ve(moi, cuon) {
    const t = hienTai().ten;
    const f = MAN[t] || MAN.chinh;
    f(moi);
    toMau(man);
    if (moi) window.scrollTo(0, 0); else if (cuon != null) window.scrollTo(0, cuon);
    veMini();
  }
  function veLai() { const y = window.scrollY; ve(false, y); }
  let henNhe = 0;
  function veNhe() {
    // cập nhật nhỏ, không vẽ lại cả màn (để kéo thanh tua không bị giật)
    if (henNhe) return;
    henNhe = requestAnimationFrame(() => {
      henNhe = 0;
      veMini();
      const t = hienTai().ten;
      if (t === 'phat') capPhat();
      else if (t === 'thu') capThu();
    });
  }

  // ───────────── các màn ─────────────
  const MAN = {};

  MAN.chinh = () => {
    let h = dau('<b>GADIO</b> <small>– Chốn thương mình</small>', false, '<button class="nut-dau" data-hd="moVe" aria-label="Về bản web này">' + IC.khien + '</button>');
    h += '<div class="trang">';
    h += muc('MỘT LÁ THƯ');
    h += dong({ hd: 'moThu', ic: IC.hThu, mau: '#9B2C22', t1: 'Một Lá Thư', t2: K.vt.thu > 3 ? 'Đang nghe dở ở ' + gio(K.vt.thu) : 'Tại sao tui lại làm ra ứng dụng này?' });
    if (N) {
      h += muc('ĐANG NGHE');
      h += dong({ hd: 'moPhat', ic: IC.hNghe, mau: '#D2453A', t1: N.ten, t2: trangThai || N.mo, dang: true });
    } else if (K.gan) {
      h += muc('NGHE TIẾP');
      const g = K.gan;
      const ten = g.loai === 'live' ? (KENH[g.id] || {}).ten : g.loai === 'thu' ? 'Một Lá Thư' : g.tap && g.tap.t;
      if (ten) h += dong({ hd: 'tiepGan', ic: IC.hNghe, mau: '#D2453A', t1: ten, t2: 'Lần nghe gần nhất · chạm để nghe tiếp' });
    }
    h += muc('KHOẢNG ĐỜI ĐẸP NHẤT');
    const hn = K.so[homNay()] || 0;
    h += dong({ hd: 'moSo', ic: IC.hSo, mau: '#7FA88A', t1: 'Thống kê nghe', t2: hn > 30 ? 'Hôm nay đã nghe ' + phutChu(hn) : 'Nghe là app ghi lại — xem lại những giờ đẹp nhất ở đây' });

    h += '<div class="muc"><span>CÁC ĐÀI</span><button class="nut" data-hd="' + (sapXep ? 'xongSapXep' : 'sapXep') + '">' + (sapXep ? 'Xong' : 'Sắp xếp') + '</button></div>';
    K.thuTu.forEach((d, i) => {
      const them = sapXep ? '<span class="sap"><button class="sao-nut" data-hd="dichDai" data-i="' + i + '" data-b="-1" aria-label="Lên">' + IC.len + '</button>'
        + '<button class="sao-nut" data-hd="dichDai" data-i="' + i + '" data-b="1" aria-label="Xuống">' + IC.xuong + '</button></span>' : '';
      h += dong({ hd: sapXep ? 'khong' : 'moDai', data: { d }, huy: HUY_DAI[d], mau: MAU_DAI[d], t1: TEN_DAI[d], t2: MO_TA_DAI[d], phai: sapXep ? '' : 'LIVE', live: true, dang: N && N.d === d, them });
    });

    const yt = Object.keys(K.yt);
    if (yt.length) {
      h += muc('YÊU THÍCH');
      yt.forEach(k => {
        if (k[0] === 'k' && KENH[k.slice(1)]) {
          const c = KENH[k.slice(1)];
          h += dong({ hd: 'phatKenh', data: { k: c.id }, huy: c.huy, mau: c.mau, t1: c.ten, t2: c.mo, phai: 'LIVE', live: true, dang: N && N.khoa === k, them: nutSao(k) });
        } else if (k[0] === 's' && SHOW[+k.slice(1)]) {
          const c = SHOW[+k.slice(1)];
          h += dong({ hd: 'moShow', data: { s: c.id }, huy: HUY_DAI[c.d], mau: MAU_DAI[c.d], t1: c.ten, t2: c.d === 0 ? 'VOH ' + c.kenh : c.kenh, dang: N && N.khoa === k, them: nutSao(k) });
        }
      });
    }

    h += muc('THẾ GIỚI');
    h += dong({ hd: 'moTim', huy: 'TÌM', mau: '#C2185B', t1: 'Tìm đài khắp thế giới', t2: 'Giao hưởng, baroque, opera, jazz… nghe thử rồi thêm vào đây' });
    dsTheGioi().forEach(c => {
      h += dong({ hd: 'phatKenh', data: { k: c.id }, huy: c.huy, mau: c.mau, t1: c.ten, t2: c.mo, phai: diaChi(c).length ? 'LIVE' : 'chỉ http', live: true, dang: N && N.khoa === 'k' + c.id,
        them: c.chon ? '' : '<button class="sao-nut" data-hd="boTheGioi" data-k="' + e(c.id) + '" aria-label="Bỏ khỏi danh sách">' + IC.xoa + '</button>' });
    });

    h += muc('ÁNH SÁNG');
    h += dong({ hd: 'moAnhSang', huy: 'SÁNG', mau: '#E2709E', t1: 'Câu ánh sáng xen giữa lúc nghe', t2: K.as.bat ? 'Mỗi ' + K.as.phut + ' phút nghe · ' + (K.as.chuong ? AS_TIENG.find(t => t[0] === K.as.tieng)[1] : 'không chuông') : 'Đang tắt · chạm để bật', phai: K.as.bat ? 'BẬT' : '' });
    const lo = ON.LOAI[K.on.loai] || ON.LOAI[2];
    h += muc('TIẾNG ỒN SONG SONG');
    h += dong({ hd: 'moOn', huy: lo.huy, mau: lo.mau, t1: 'Trộn radio với tiếng ồn', t2: K.on.bat ? ON.ten(K.on.loai, K.on.nhip) + ' · tiếng ồn ' + K.on.am : 'Đang tắt · chạm để chọn tiếng ồn', phai: K.on.bat ? 'BẬT' : '' });
    h += muc('SỔ GHI CHÚ');
    h += dong({ hd: 'moGhiChu', huy: 'GHI', mau: '#C2185B', t1: 'Ghi chú khi nghe', t2: K.gc.length ? K.gc.length + ' ghi chú · bấm để xem, nghe lại đúng đoạn lúc ghi' : 'Đang nghe mà nảy ý: bấm "Ghi chú" ở màn đang nghe', phai: K.gc.length ? String(K.gc.length) : '' });
    h += '<p class="ghi giua">Gadio ' + e(PHIEN_BAN) + ' · hết tập là thôi, không tự phát tập khác</p>';
    h += '</div>';
    man.innerHTML = h;
  };
  let sapXep = false;
  const dsTheGioi = () => KENH_CHON.map(k => KENH[k.id]).concat((K.tg || []).map(k => KENH[k.id]).filter(Boolean));

  MAN.dai = () => {
    const m = hienTai(), d = m.d;
    const coLamMoi = d <= 1;
    let h = dau(e(TEN_DAI[d]), true, coLamMoi ? '<button class="nut-dau" data-hd="lamMoiDai" aria-label="Làm mới danh sách show">' + IC.lamMoi + '</button>' : '');
    h += '<div class="trang">';
    const ds = DS_SHOW[d] || [];
    if (ds.length > 8) h += '<div class="o-tim"><input id="loc" type="search" placeholder="Lọc show — gõ vài chữ, không cần dấu" autocomplete="off" value="' + e(m.loc || '') + '"></div>';
    h += '<div id="ds"></div>';
    h += '<p class="ghi giua">' + (dangLamMoi[d] ? 'Đang hỏi đài danh sách show mới…' : ds.length ? 'Danh sách: ' + e(NGUON_SHOW[d]) : '') + '</p>';
    h += '</div>';
    man.innerHTML = h;
    const loc = $('#loc');
    if (loc) loc.oninput = () => { m.loc = loc.value; veDsDai(); };
    veDsDai();
    if (!DS_SHOW[d]) napShow().then(() => { if (hienTai() === m) veLai(); });
  };
  function veDsDai() {
    const m = hienTai(), d = m.d, el = $('#ds');
    if (!el) return;
    const loc = boDau(m.loc || '').trim();
    let h = '';
    const kenh = kenhCuaDai(d).filter(k => !loc || boDau(k.ten + ' ' + k.mo).indexOf(loc) >= 0);
    if (kenh.length) {
      h += muc('TRỰC TIẾP');
      kenh.forEach(k => {
        const ok = diaChi(k).length;
        h += dong({ hd: 'phatKenh', data: { k: k.id }, huy: k.huy, mau: k.mau, t1: k.ten, t2: k.mo, phai: ok ? 'LIVE' : 'chỉ http', live: true, dang: N && N.khoa === 'k' + k.id, them: nutSao('k' + k.id) });
      });
    }
    let nhom = null;
    (DS_SHOW[d] || []).forEach(c => {
      if (loc && boDau(c.ten).indexOf(loc) < 0) return;
      if (c.kenh !== nhom) { nhom = c.kenh; h += muc(e((d === 0 ? 'VOH ' + nhom : nhom).toUpperCase())); }
      h += dong({ hd: 'moShow', data: { s: c.id }, huy: HUY_DAI[d], mau: MAU_DAI[d], t1: c.ten, t2: d > 1 ? 'Podcast · nghe lại' : 'Nghe lại', dang: N && N.khoa === 's' + c.id, them: nutSao('s' + c.id) });
    });
    if (loc && !h) h = '<p class="trong">Không có gì khớp "' + e(m.loc) + '".</p>';
    el.innerHTML = h;
    toMau(el);
  }

  MAN.show = moi => {
    const m = hienTai(), ct = SHOW[m.s];
    if (!ct) { man.innerHTML = dau('Show', true) + '<p class="trong">Không tìm thấy show này.</p>'; return; }
    const o = TAP[m.s];
    if (moi && (!o || !o.luc || Date.now() - o.luc > 600000)) moShowTai(m.s);
    let h = dau(e(ct.ten), true, '<button class="nut-dau" data-hd="sao" data-khoa="s' + ct.id + '" aria-label="Yêu thích">' + (K.yt['s' + ct.id] ? IC.sao : IC.saoRong) + '</button>'
      + '<button class="nut-dau" data-hd="taiLaiShow" aria-label="Xem tập mới">' + IC.lamMoi + '</button>');
    h += '<div class="trang">';
    h += '<p class="ghi">' + e(ct.d === 0 ? 'VOH ' + ct.kenh : ct.kenh) + (o && o.tongTap ? ' · ' + o.tongTap.toLocaleString('vi-VN') + ' tập' : '') + '</p>';
    if (o && o.loi) h += '<div class="loi">' + e(o.loi) + '</div>';
    (o ? o.taps : []).forEach(t => {
      const vt = K.vt[t.u];
      h += dong({ hd: 'phatTap', data: { s: ct.id, u: t.u }, huy: '', ic: IC.phat, mau: '#7FA88A', t1: t.t,
        t2: [ngayHien(t.ngay), t.giay ? gio(t.giay) : '', vt ? 'nghe dở ' + gio(vt) : ''].filter(Boolean).join(' · '), dang: N && N.u === t.u });
    });
    if (o && o.dangTai) h += '<p class="trong">Đang tải danh sách tập…</p>';
    else if (o && !o.loi && o.trang > 0 && o.trang < o.tong) h += dong({ hd: 'taiThem', data: { s: ct.id }, huy: '+', mau: '#96727F', t1: 'Tải thêm tập cũ hơn', t2: 'Trang ' + (o.trang + 1) + '/' + o.tong });
    else if (o && !o.taps.length && !o.loi) h += '<p class="trong">Chưa có tập nào.</p>';
    h += '</div>';
    man.innerHTML = h;
  };

  MAN.phat = () => {
    if (!N) {
      man.innerHTML = dau('Đang nghe', true) + '<div class="trang"><p class="trong">Chưa nghe gì. Chọn một đài hay một tập ở màn đầu.</p>'
        + '<div class="hang giua"><button class="nut" data-hd="veChinh">Về màn đầu</button></div></div>';
      return;
    }
    const live = N.loai === 'live';
    let h = dau('Đang nghe', true, (N.loai === 'live' ? nutSao(N.khoa) : N.loai === 'tap' ? nutSao(N.khoa) : ''));
    h += '<div class="phat">';
    h += '<div class="bia" id="bia" data-mau="' + e(N.mau) + '">' + e(N.huy) + '</div>';
    h += '<h2>' + e(N.ten) + '</h2><p class="mo">' + e(N.mo) + '</p>';
    h += '<p class="tt" id="tt"></p>';
    if (!live) h += '<div class="thanh"><span id="tg1">0:00</span><input id="tien" type="range" min="0" max="1" step="1" value="0" aria-label="Tua"><span id="tg2">0:00</span></div>';
    h += '<div class="dieu">';
    if (!live) h += '<button class="tron" data-hd="tua" data-s="-30" aria-label="Lùi 30 giây">−30</button>';
    else h += '<button class="tron" data-hd="doiKenh" data-b="-1" aria-label="Đài trước">' + IC.lui30 + '</button>';
    h += '<button class="lon" id="nutLon" data-hd="batTat" aria-label="Phát hoặc tạm dừng">' + IC.phat + '</button>';
    if (!live) h += '<button class="tron" data-hd="tua" data-s="30" aria-label="Tới 30 giây">+30</button>';
    else h += '<button class="tron" data-hd="doiKenh" data-b="1" aria-label="Đài sau">' + IC.toi30 + '</button>';
    h += '</div>';
    h += '<div id="sangO"></div>';
    h += '<div class="hang giua">'
      + '<button class="nut" data-hd="moHen">' + IC.hen + '<span id="henChu">Hẹn giờ tắt</span></button>'
      + '<button class="nut" data-hd="ghiChu">' + IC.but + 'Ghi chú</button>'
      + (N.loai !== 'thu' ? '<button class="nut" data-hd="sangNgay">' + IC.sang + 'Ánh sáng ngay</button>' : '')
      + '<button class="nut' + (K.on.bat ? ' chon' : '') + '" data-hd="moOn">' + IC.song + 'Tiếng ồn</button>'
      + '</div>';
    if (N.loai === 'thu') h += '<div class="hang giua"><button class="nut dam" data-hd="moThu">Mở thư đọc theo</button></div>';
    h += '</div>';
    man.innerHTML = h;
    const r = $('#tien');
    if (r) {
      r.addEventListener('input', () => { keoTua = true; $('#tg1').textContent = gio(+r.value); });
      r.addEventListener('change', () => { keoTua = false; if (!sang) au.currentTime = +r.value; });
    }
    capPhat();
  };
  let keoTua = false;
  function capPhat() {
    if (!N) return;
    const tt = $('#tt'); if (tt) tt.textContent = trangThai;
    const dung = au.paused || N.hong;
    const nl = $('#nutLon'); if (nl) nl.innerHTML = dung ? IC.phat : IC.tam;
    const bia = $('#bia'); if (bia) bia.classList.toggle('chay', !dung);
    const r = $('#tien');
    if (r && !keoTua && !sang && isFinite(au.duration)) {
      r.max = Math.floor(au.duration); r.value = Math.floor(au.currentTime);
      $('#tg1').textContent = gio(au.currentTime); $('#tg2').textContent = gio(au.duration);
    }
    const hc = $('#henChu');
    if (hc) hc.textContent = !hen ? 'Hẹn giờ tắt' : hen.hetTap ? 'Tắt khi hết tập' : 'Tắt sau ' + gio((hen.den - Date.now()) / 1000);
    const so = $('#sangO');
    if (so) {
      const chu = sang ? sang.cau.chu : '';
      if (so.dataset.chu !== chu) { so.dataset.chu = chu; so.innerHTML = chu ? '<div class="loi-sang">' + e(chu) + '</div>' : ''; }
    }
  }

  function veMini() {
    const t = hienTai().ten;
    if (!N || t === 'phat') { mini.classList.add('an'); return; }
    mini.classList.remove('an');
    const k = N.khoa + '|' + N.ten;
    if (mini.dataset.k !== k) {
      mini.dataset.k = k;
      mini.innerHTML = '<span class="huy" data-mau="' + e(N.mau) + '">' + e(N.huy) + '</span>'
        + '<span class="giua" data-hd="moPhat" role="button"><span class="t1">' + e(N.ten) + '</span><span class="t2" id="miniTt"></span></span>'
        + '<button class="nut-tron" data-hd="batTat" id="miniNut" aria-label="Phát hoặc tạm dừng"></button>';
      toMau(mini);
    }
    $('#miniTt').textContent = sang ? 'Ánh sáng' : trangThai || N.mo;
    $('#miniNut').innerHTML = au.paused || N.hong ? IC.phat : IC.tam;
  }

  // Lá thư
  let THU = null;
  MAN.thu = () => {
    let h = dau('Một Lá Thư', true, '');
    h += '<div class="hang giua"><button class="nut dam" data-hd="ngheThu" id="nutThu">' + IC.phat + 'Nghe lá thư</button>'
      + (K.vt.thu > 3 ? '<button class="nut" data-hd="thuTuDau">Nghe từ đầu</button>' : '') + '</div>';
    h += '<div class="thu" id="thuChu"><p class="trong">Đang mở thư…</p></div>';
    man.innerHTML = h;
    const veChu = () => {
      let c = '';
      THU.doan.forEach(d => {
        const lop = { TUA: 'tua', PHU: 'phu', KY: 'ky' }[d.loai] || '';
        c += '<p class="' + lop + '">' + d.cau.map(x => '<span data-hd="thuToi" data-a="' + x.a + '">' + e(x.chu) + '</span>').join(' ') + '</p>';
      });
      $('#thuChu').innerHTML = c;
      capThu();
    };
    if (THU) veChu();
    else layJson('du/mot-la-thu.json').then(j => { THU = j; if (hienTai().ten === 'thu') veChu(); }).catch(() => { $('#thuChu').innerHTML = '<p class="trong">Không mở được thư.</p>'; });
  };
  let cauThu = -1;
  function capThu() {
    const dang = N && N.loai === 'thu' && !au.paused;
    const nt = $('#nutThu');
    if (nt) nt.innerHTML = dang ? IC.tam + 'Tạm dừng' : IC.phat + (K.vt.thu > 3 ? 'Nghe tiếp từ ' + gio(K.vt.thu) : 'Nghe lá thư');
    if (!N || N.loai !== 'thu' || !THU) return;
    const ms = au.currentTime * 1000, ds = $$('#thuChu span');
    let k = -1;
    ds.forEach((s, i) => { if (+s.dataset.a <= ms) k = i; });
    if (k !== cauThu) {
      ds.forEach((s, i) => s.classList.toggle('dang', i === k));
      if (k >= 0 && !au.paused) ds[k].scrollIntoView({ block: 'center', behavior: 'smooth' });
      cauThu = k;
    }
  }

  // Ánh sáng
  MAN.anhSang = () => {
    const a = K.as;
    let h = dau('Ánh sáng', true, '');
    h += '<div class="trang">';
    h += '<label class="cong-tac"><span><b>Câu ánh sáng xen giữa lúc nghe</b><small>Đang nghe radio hay podcast, cứ đủ giờ thì Gadio tạm dừng, rung chuông rồi đọc một câu, đọc xong nghe tiếp.</small></span>'
      + '<input type="checkbox" data-hd="asBat"' + (a.bat ? ' checked' : '') + '></label>';
    h += muc('BAO LÂU MỘT CÂU');
    h += '<div class="chips">' + AS_PHUT.map(p => '<button class="nut' + (a.phut === p ? ' chon' : '') + '" data-hd="asPhut" data-p="' + p + '">' + p + ' phút</button>').join('') + '</div>';
    h += muc('TIẾNG BÁO TRƯỚC CÂU');
    h += '<label class="cong-tac"><span><b>Rung chuông trước khi đọc</b><small>Chạm tên tiếng để nghe thử và chọn.</small></span><input type="checkbox" data-hd="asChuong"' + (a.chuong ? ' checked' : '') + '></label>';
    h += '<div class="chips">' + AS_TIENG.map(t => '<button class="nut' + (a.tieng === t[0] ? ' chon' : '') + '" data-hd="asTieng" data-m="' + t[0] + '">' + e(t[1]) + '</button>').join('') + '</div>';
    h += muc('CÂU ÁNH SÁNG TÂM · ' + CAU.length + ' CÂU');
    h += '<p class="ghi">Câu chọn từ sách A New Earth (Eckhart Tolle). Chạm để nghe thử, bấm thùng rác để tạm không phát câu đó (bấm + để bật lại).</p>';
    h += '<div class="cau-ds">' + CAU.map(c => dong({ hd: 'ngheCau', data: { m: c.ma }, ic: IC.sang, mau: K.as.tat[c.ma] ? '#C9B5BE' : '#E2709E', t1: c.chu, t2: gio(c.ms / 1000) + (K.as.tat[c.ma] ? ' · đang tắt' : ''),
      them: '<button class="sao-nut" data-hd="tatCau" data-m="' + c.ma + '" aria-label="Bật hoặc tắt câu này">' + (K.as.tat[c.ma] ? IC.cong : IC.xoa) + '</button>' })).join('') + '</div>';
    h += '<p class="ghi">Bản web không hạ nhỏ radio được (iPhone không cho trang web đổi âm lượng), nên Gadio tạm dừng radio trong lúc đọc câu.</p>';
    h += '</div>';
    man.innerHTML = h;
  };
  const thu = new Audio(); thu.setAttribute('playsinline', '');
  function ngheThu(url) {
    if (N && !au.paused) { bao('Đang nghe radio — câu sẽ chen vào ngay'); return false; }
    thu.src = url; thu.play().catch(() => { });
    return true;
  }

  // Tiếng ồn
  MAN.on = () => {
    const o = K.on;
    let h = dau('Tiếng ồn song song', true, '');
    h += '<div class="trang">';
    h += '<label class="cong-tac"><span><b>Trộn tiếng ồn khi nghe radio</b><small>Tiếng ồn tự chạy khi radio phát, tự dừng khi radio dừng.</small></span><input type="checkbox" data-hd="onBat"' + (o.bat ? ' checked' : '') + '></label>';
    h += '<div class="hang giua"><button class="nut' + (thuOn ? ' chon' : '') + '" data-hd="onThu">' + (thuOn ? IC.tam + 'Dừng nghe thử' : IC.phat + 'Nghe thử tiếng ồn') + '</button></div>';
    h += '<div class="thanh-truot"><label><span>Tiếng ồn</span><span id="amSo">' + o.am + '</span></label><input id="onAm" type="range" min="0" max="100" value="' + o.am + '"></div>';
    h += '<p class="ghi">Radio chỉnh bằng nút âm lượng của iPhone; thanh này chỉnh tiếng ồn so với radio.</p>';
    h += muc('CHỌN TIẾNG');
    ON.LOAI.forEach((l, i) => { h += dong({ hd: 'onLoai', data: { l: i }, huy: l.huy, mau: l.mau, t1: l.ten, t2: l.mo, dang: o.loai === i, phai: o.loai === i ? '✓' : '' }); });
    if (ON.coNhip(o.loai)) {
      h += muc('NHỊP');
      h += '<div class="chips">' + ON.NHIP.map(n => '<button class="nut' + (o.nhip === n ? ' chon' : '') + '" data-hd="onNhip" data-n="' + n + '">' + e(ON.tenNhip(n)) + '</button>').join('') + '</div>';
    }
    h += '<p class="ghi">Lưu ý: tiếng ồn sinh bằng Web Audio; khi khoá màn hình, iOS có thể dừng phần này trước radio.</p>';
    h += '</div>';
    man.innerHTML = h;
    const r = $('#onAm');
    r.addEventListener('input', () => { o.am = +r.value; $('#amSo').textContent = o.am; ON.am(o.am); luu(); });
  };
  function capOn() { if (thuOn || (K.on.bat && N && !au.paused)) batOn(); else ON.tat(); }

  // Tìm đài thế giới (TheGioi.java, kho radio-browser.info)
  const NHAN = ['Giao hưởng', 'Baroque', 'Opera', 'Piano', 'Jazz', 'Thư giãn', 'Nhạc phim', 'Pop'];
  const THE = ['classical', 'baroque', 'opera', 'piano', 'jazz', 'relax', 'soundtrack', 'pop'];
  const MAY_TG = ['de1.api.radio-browser.info', 'de2.api.radio-browser.info', 'all.api.radio-browser.info'];
  const CHINH_TRI = ['radio free asia', 'voice of america', 'bbc vietnamese', 'bbc tieng viet', 'rfi tieng viet', 'rfi vietnamien', 'politic',
    'chan troi moi', 'dap loi song nui', 'viet nam canh tan', 'viet tan'];
  let ketQua = null;
  async function timTg(loc, nhan) {
    ketQua = { dangTim: true, hoi: nhan, ds: [] }; veLai();
    let loi = null;
    for (const may of MAY_TG) {
      try {
        const ds = await layJson('https://' + may + '/json/stations/search?' + loc + '&hidebroken=true&order=clickcount&reverse=true&limit=60');
        if (!Array.isArray(ds)) throw new Error('kho trả dữ liệu lạ');
        const kq = [], da = {};
        let bo = 0;
        ds.forEach(x => {
          const url = gon(x.url_resolved || x.url), ten = gon(x.name).replace(/^[\s\-_#|*~.:>=+]+/, '').slice(0, 70);
          const codec = String(x.codec || '').toUpperCase(), du = url.toLowerCase().split('?')[0];
          const t = ' ' + boDau(ten + ' ' + (x.tags || '') + ' ' + url) + ' ';
          if (!/^https?:\/\//.test(url) || x.hls || /\.(m3u8|m3u|pls|asx|xspf)$/.test(du) || ['MP3', 'AAC', 'AAC+'].indexOf(codec) < 0 || x.lastcheckok === 0
            || (ten.match(/[a-z]/gi) || []).length < 2 || CHINH_TRI.some(c => t.indexOf(c) >= 0) || /[^a-z0-9](rfa|voa)[^a-z0-9]/.test(t)
            || (boDau(x.language || '').indexOf('vietnam') >= 0 && String(x.countrycode).toUpperCase() !== 'VN')) { bo++; return; }
          if (LA_HTTPS && !url.startsWith('https://')) { bo++; return; }
          const id = x.stationuuid || url;
          if (da[id] || kq.some(k => k.urls[0] === url)) return; da[id] = 1;
          const cc = String(x.countrycode || '').toUpperCase();
          kq.push({ id, ten, mo: [x.country, codec + (x.bitrate ? ' ' + x.bitrate + 'k' : ''), gon(x.tags).split(',').slice(0, 3).join(', ')].filter(Boolean).join(' · '),
            urls: [url], huy: cc.length === 2 ? cc : 'WEB', mau: MAU_TG[bam(id) % MAU_TG.length], d: 8 });
        });
        ketQua = { hoi: nhan, ds: kq, bo };
        kq.forEach(k => { if (!KENH[k.id]) KENH[k.id] = k; });
        veLai();
        return;
      } catch (x) { loi = x; }
    }
    ketQua = { hoi: nhan, ds: [], loi: loiMang(loi) }; veLai();
  }
  MAN.tim = () => {
    let h = dau('Tìm đài thế giới', true, '');
    h += '<div class="trang">';
    h += '<div class="o-tim"><input id="oTim" type="search" placeholder="Tên đài hoặc thể loại (jazz, piano…)" autocomplete="off" enterkeyhint="search"><button class="nut dam" data-hd="timChu">' + IC.tim + '</button></div>';
    h += '<div class="chips">' + NHAN.map((n, i) => '<button class="nut' + (ketQua && ketQua.hoi === n ? ' chon' : '') + '" data-hd="timLoai" data-i="' + i + '">' + n + '</button>').join('') + '</div>';
    if (ketQua) {
      if (ketQua.dangTim) h += '<p class="trong">Đang tìm…</p>';
      else if (ketQua.loi) h += '<div class="loi">' + e(ketQua.loi) + '</div>';
      else {
        h += '<p class="ghi">' + ketQua.ds.length + ' đài cho "' + e(ketQua.hoi) + '"' + (ketQua.bo ? ' · bỏ ' + ketQua.bo + ' đài không mở được trên web (http, HLS…) hoặc không hợp' : '') + '</p>';
        ketQua.ds.forEach(k => {
          const da = (K.tg || []).some(x => x.id === k.id);
          h += dong({ hd: 'phatKenh', data: { k: k.id }, huy: k.huy, mau: k.mau, t1: k.ten, t2: k.mo, dang: N && N.khoa === 'k' + k.id,
            them: '<button class="sao-nut" data-hd="themTheGioi" data-k="' + e(k.id) + '" aria-label="Thêm vào màn đầu">' + (da ? IC.sao : IC.cong) + '</button>' });
        });
      }
    } else h += '<p class="trong">Kho đài: radio-browser.info (cộng đồng). Nghe thử rồi bấm + để thêm vào màn đầu.</p>';
    h += '</div>';
    man.innerHTML = h;
    const o = $('#oTim');
    o.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); H.timChu(); } });
  };

  // Ghi chú
  MAN.ghiChu = () => {
    let h = dau('Sổ ghi chú', true, '');
    h += '<div class="trang">';
    if (!K.gc.length) h += '<p class="trong">Chưa có ghi chú. Đang nghe mà nảy ý thì bấm "Ghi chú" ở màn đang nghe.</p>';
    K.gc.slice().reverse().forEach(g => {
      h += dong({ hd: 'ngheGhi', data: { id: g.id }, huy: 'GHI', mau: '#C2185B', t1: g.chu,
        t2: new Date(g.luc).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' · ' + g.ten + (g.giay ? ' · ' + gio(g.giay) : ''),
        them: '<button class="sao-nut" data-hd="xoaGhi" data-id="' + g.id + '" aria-label="Xoá">' + IC.xoa + '</button>' });
    });
    h += '</div>';
    man.innerHTML = h;
  };

  // Thống kê
  MAN.so = () => {
    let h = dau('Thống kê nghe', true, '');
    h += '<div class="trang">';
    const hn = K.so[homNay()] || 0;
    h += '<p class="so-lon">' + phutChu(hn) + '</p><p class="ghi giua">nghe hôm nay</p>';
    const ngay = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(Date.now() - i * 86400000); const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); ngay.push([d, K.so[k] || 0]); }
    const max = Math.max(60, ...ngay.map(x => x[1]));
    h += muc('7 NGÀY QUA');
    h += '<div class="cot">' + ngay.map(x => '<div data-cao="' + Math.round(x[1] / max * 100) + '"></div>').join('') + '</div>';
    h += '<div class="cot-nhan">' + ngay.map(x => '<span>' + ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][x[0].getDay()] + '<br>' + Math.round(x[1] / 60) + 'p</span>').join('') + '</div>';
    const tong = Object.values(K.so).reduce((a, b) => a + b, 0);
    h += '<p class="ghi giua">Tổng từ ngày đầu: ' + phutChu(tong) + ' · ' + Object.keys(K.so).length + ' ngày có nghe</p>';
    const top = Object.entries(K.nghe).sort((a, b) => b[1].giay - a[1].giay).slice(0, 8);
    if (top.length) {
      h += muc('NGHE NHIỀU NHẤT');
      top.forEach(([k, v]) => { h += dong({ hd: 'khong', huy: k[0] === 'k' ? 'LIVE' : k === 'thu' ? 'THƯ' : 'SHOW', mau: '#7FA88A', t1: v.ten, t2: phutChu(v.giay) }); });
    }
    h += '</div>';
    man.innerHTML = h;
    $$('.cot div').forEach(x => { x.style.height = Math.max(2, +x.dataset.cao) + '%'; });
  };

  // Về bản web này (bảo mật, giới hạn)
  MAN.ve = () => {
    let h = dau('Về bản web này', true, '');
    h += '<div class="trang">';
    h += muc('AN TOÀN');
    h += '<p class="ghi">• Gadio bản web chạy trong khung cách ly (sandbox) của Safari: không cài gì vào máy, không cần hồ sơ cấu hình, không xin quyền micro, vị trí hay danh bạ.</p>';
    h += '<p class="ghi">• Mọi thứ (yêu thích, ghi chú, thống kê) chỉ lưu trên chính iPhone này, không gửi đi đâu. Trang không có quảng cáo, không có mã theo dõi, không dùng thư viện bên ngoài.</p>';
    h += '<p class="ghi">• Trang chỉ nói chuyện với máy chủ của các đài (VOH, VOV, podcast) và kho radio-browser.info khi bạn bấm tìm.</p>';
    h += muc('GIỚI HẠN SO VỚI BẢN ANDROID');
    h += '<p class="ghi">• Không có: YouTube, giọng đọc VieNeu, ghi âm lời và ghi radio, tải về nghe offline, sao lưu/đồng bộ, Note thần kỳ, Cạn ráo, video ngắn.</p>';
    h += '<p class="ghi">• Chỉ mở được luồng https. Đài nào chỉ có http sẽ ghi "chỉ http".</p>';
    h += '<p class="ghi">• Danh sách tập VOH/VOV/podcast cần máy chủ của đài cho phép trang web đọc (CORS). Nếu không được, vẫn nghe trực tiếp bình thường.</p>';
    h += '<p class="ghi">• Khi khoá màn hình, iOS đôi khi dừng trang web. Nếu tạm dừng lâu, mở lại Gadio rồi bấm phát.</p>';
    h += muc('DỮ LIỆU');
    h += '<div class="hang"><button class="nut" data-hd="xoaHet">' + IC.xoa + 'Xoá toàn bộ dữ liệu Gadio trên máy</button></div>';
    h += '<p class="ghi giua">Gadio ' + e(PHIEN_BAN) + '</p>';
    h += '</div>';
    man.innerHTML = h;
  };

  // ───────────── hộp thoại ─────────────
  function moHop(html) { hop.innerHTML = '<div class="khung">' + html + '</div>'; hop.classList.remove('an'); toMau(hop); }
  function dongHop() { hop.classList.add('an'); hop.innerHTML = ''; }
  hop.addEventListener('click', ev => { if (ev.target === hop) dongHop(); });

  // ───────────── xử lý chạm ─────────────
  const H = {
    lui: () => history.length > 1 && stack.length > 1 ? history.back() : lui(),
    veChinh, khong: () => { },
    moVe: () => di('ve'),
    moThu: () => di('thu'),
    moPhat: () => di('phat'),
    moSo: () => di('so'),
    moTim: () => di('tim'),
    moAnhSang: () => di('anhSang'),
    moOn: () => di('on'),
    moGhiChu: () => di('ghiChu'),
    tiepGan: () => tiepGan(),
    moDai: d => { napShow(); di('dai', { d: +d.d }); },
    moShow: d => di('show', { s: +d.s }),
    lamMoiDai: () => lamMoiDai(hienTai().d),
    taiLaiShow: () => moShowTai(hienTai().s),
    taiThem: d => moShowTai(+d.s, true),
    phatKenh: d => phatKenh(d.k),
    phatTap: d => phatTap(+d.s, d.u),
    batTat: () => batTat(),
    tua: d => tua(+d.s),
    doiKenh: d => doiKenh(+d.b),
    sao: d => { const k = d.khoa; if (K.yt[k]) delete K.yt[k]; else K.yt[k] = 1; luu(); bao(K.yt[k] ? 'Đã thêm vào Yêu thích' : 'Đã bỏ khỏi Yêu thích'); veLai(); },
    sapXep: () => { sapXep = true; veLai(); },
    xongSapXep: () => { sapXep = false; luu(); veLai(); },
    dichDai: d => { const i = +d.i, j = i + +d.b; if (j < 0 || j >= K.thuTu.length) return; [K.thuTu[i], K.thuTu[j]] = [K.thuTu[j], K.thuTu[i]]; luu(); veLai(); },
    boTheGioi: d => { K.tg = (K.tg || []).filter(x => x.id !== d.k); delete K.yt['k' + d.k]; luu(); bao('Đã bỏ đài khỏi màn đầu'); veLai(); },
    themTheGioi: d => {
      const k = KENH[d.k]; if (!k) return;
      if ((K.tg || []).some(x => x.id === k.id)) { K.tg = K.tg.filter(x => x.id !== k.id); bao('Đã bỏ khỏi màn đầu'); }
      else { if (K.tg.length >= 60) { bao('Đủ 60 đài rồi — bỏ bớt đài cũ trước nhen'); return; } K.tg.push({ id: k.id, ten: k.ten, mo: k.mo, urls: k.urls, huy: k.huy, mau: k.mau }); bao('Đã thêm "' + k.ten + '" vào màn đầu'); }
      luu(); veLai();
    },
    timLoai: d => { const i = +d.i; timTg('tag=' + encodeURIComponent(THE[i]) + (i === 0 ? '&tagExact=true' : ''), NHAN[i]); },
    timChu: () => {
      const q = gon(($('#oTim') || {}).value);
      if (!q) return;
      const i = NHAN.findIndex((n, j) => boDau(n) === boDau(q) || THE[j] === boDau(q));
      if (i >= 0) H.timLoai({ i });
      else timTg('name=' + encodeURIComponent(q), q);
    },
    moHen: () => {
      moHop('<h3>Hẹn giờ tắt</h3><p class="ghi">Đến giờ Gadio tắt radio và tiếng ồn.</p><div class="chips">'
        + [15, 30, 45, 60, 90, 120].map(p => '<button class="nut" data-hd="datHen" data-p="' + p + '">' + p + ' phút</button>').join('')
        + (N && N.loai !== 'live' ? '<button class="nut" data-hd="datHen" data-p="-1">Hết tập này</button>' : '')
        + (hen ? '<button class="nut dam" data-hd="datHen" data-p="0">Bỏ hẹn giờ</button>' : '') + '</div>');
    },
    datHen: d => { dongHop(); datHen(+d.p); },
    ghiChu: () => {
      if (!N) return;
      const giay = N.loai !== 'live' && !sang ? Math.floor(au.currentTime) : 0;
      moHop('<h3>Ghi chú' + (giay ? ' lúc ' + gio(giay) : '') + '</h3><p class="ghi">' + e(N.ten) + '</p><textarea id="oGhi" placeholder="Nảy ý gì thì ghi lại…"></textarea>'
        + '<div class="hang giua"><button class="nut" data-hd="dongHop">Thôi</button><button class="nut dam" data-hd="luuGhi" data-g="' + giay + '">Lưu ghi chú</button></div>');
      setTimeout(() => { const t = $('#oGhi'); if (t) t.focus(); }, 50);
    },
    dongHop,
    luuGhi: d => {
      const chu = gon(($('#oGhi') || {}).value);
      if (!chu) { dongHop(); return; }
      K.gc.push({ id: Date.now(), luc: Date.now(), chu, ten: N.ten, mo: N.mo, loai: N.loai, khoa: N.khoa, id2: N.id || '', showId: N.showId || 0, u: N.u || '', tap: N.tap || null, giay: +d.g || 0 });
      luu(); dongHop(); bao('Đã lưu ghi chú');
    },
    ngheGhi: d => {
      const g = K.gc.find(x => String(x.id) === d.id);
      if (!g) return;
      if (g.loai === 'live') phatKenh(g.id2);
      else if (g.loai === 'thu') phatThu(g.giay);
      else if (g.tap) {
        TAP[g.showId] = TAP[g.showId] || { taps: [], trang: 0, tong: 1 };
        if (!TAP[g.showId].taps.find(t => t.u === g.u)) TAP[g.showId].taps.push(g.tap);
        K.vt[g.u] = g.giay + 3;
        napShow().then(() => phatTap(g.showId, g.u));
      }
    },
    xoaGhi: d => { K.gc = K.gc.filter(x => String(x.id) !== d.id); luu(); veLai(); },
    sangNgay: () => { if (!N || au.paused) { bao('Bấm phát trước đã'); return; } chenSang(); },
    asBat: (d, el) => { K.as.bat = el.checked; luu(); },
    asChuong: (d, el) => { K.as.chuong = el.checked; luu(); },
    asPhut: d => { K.as.phut = +d.p; luu(); veLai(); },
    asTieng: d => { K.as.tieng = d.m; luu(); ngheThu(tepTieng(d.m)); veLai(); },
    ngheCau: d => {
      const c = CAU.find(x => x.ma === d.m);
      if (!c) return;
      if (N && !au.paused && N.loai !== 'thu') { chenSang(c); di('phat'); return; }
      ngheThu('am/anhsang/' + c.ma + '.m4a');
    },
    tatCau: d => { if (K.as.tat[d.m]) delete K.as.tat[d.m]; else K.as.tat[d.m] = 1; luu(); veLai(); },
    onBat: (d, el) => { K.on.bat = el.checked; luu(); capOn(); },
    onThu: () => { thuOn = !thuOn; capOn(); veLai(); },
    onLoai: d => { K.on.loai = +d.l; luu(); capOn(); veLai(); },
    onNhip: d => { K.on.nhip = +d.n; luu(); capOn(); veLai(); },
    ngheThu: () => { if (N && N.loai === 'thu') batTat(); else phatThu(); capThu(); },
    thuTuDau: () => phatThu(0),
    thuToi: d => { const s = +d.a / 1000; if (N && N.loai === 'thu') { au.currentTime = s; if (au.paused) au.play().catch(() => { }); } else phatThu(s); },
    xoaHet: () => {
      moHop('<h3>Xoá toàn bộ dữ liệu?</h3><p class="ghi">Yêu thích, ghi chú, thống kê, đài thế giới đã thêm và cài đặt sẽ mất hết trên máy này.</p>'
        + '<div class="hang giua"><button class="nut" data-hd="dongHop">Thôi</button><button class="nut dam" data-hd="xoaThat">Xoá hết</button></div>');
    },
    xoaThat: () => {
      try { Object.keys(localStorage).filter(k => k.startsWith('gadio.')).forEach(k => localStorage.removeItem(k)); } catch (x) { }
      location.reload();
    }
  };

  document.addEventListener('click', ev => {
    moKhoaAm();
    if (K.on.bat || hienTai().ten === 'on') ON.moKhoa();
    const el = ev.target.closest('[data-hd]');
    if (!el) return;
    if (el.tagName === 'INPUT') return; // công tắc xử lý ở change
    const f = H[el.dataset.hd];
    if (!f) return;
    ev.preventDefault(); ev.stopPropagation();
    f(el.dataset, el);
  });
  document.addEventListener('change', ev => {
    const el = ev.target;
    if (el.tagName === 'INPUT' && el.type === 'checkbox' && el.dataset.hd && H[el.dataset.hd]) H[el.dataset.hd](el.dataset, el);
  });
  document.addEventListener('keydown', ev => {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.classList && ev.target.classList.contains('dong')) { ev.preventDefault(); ev.target.click(); }
  });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { ON.tiepTuc(); veLai(); } else luuViTri(true); });
  window.addEventListener('pagehide', () => luuViTri(true));

  // ───────────── màn chào (ManChao.java) ─────────────
  const BUOI = ['Sáng', 'Trưa', 'Chiều', 'Tối', 'Khuya'], THU_CHU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  function loiChao(d) {
    const g = d.getHours(), b = g >= 5 && g < 11 ? 0 : g >= 11 && g < 14 ? 1 : g >= 14 && g < 18 ? 2 : g >= 18 && g < 23 ? 3 : 4;
    const n = g < 5 ? new Date(d - 86400000) : d; // khuya vẫn tính là đêm hôm trước
    return BUOI[b] + ' ' + THU_CHU[n.getDay()].toLowerCase() + ' · ' + n.getDate() + '/' + (n.getMonth() + 1) + '/' + n.getFullYear();
  }
  function moChao() {
    const c = document.createElement('div');
    c.id = 'chao';
    c.innerHTML = '<img src="icons/logo.png" alt=""><div class="ngay">' + e(loiChao(new Date())) + '</div>'
      + '<div class="giua"><div class="ngoac">“</div><p class="cau" id="chaoCau"></p></div>'
      + '<button class="nut dam" id="chaoVao">' + IC.phat + 'Vào chốn bình an</button>';
    document.body.appendChild(c);
    $('#chaoVao').addEventListener('click', () => { moKhoaAm(); c.remove(); });
    layChu('du/chao.txt').then(s => {
      const ds = s.split('\n').map(x => x.trim()).filter(Boolean);
      if (!ds.length) return;
      let da = (K.chaoDa || []).filter(i => i < ds.length);
      if (da.length > ds.length - 5) da = [];
      let i, lan = 0;
      do { i = Math.floor(Math.random() * ds.length); } while (da.indexOf(i) >= 0 && ++lan < 50);
      da.push(i); K.chaoDa = da.slice(-400); luu();
      $('#chaoCau').textContent = ds[i];
    }).catch(() => { });
  }

  // ───────────── khởi động ─────────────
  napShow().then(() => { if (hienTai().ten !== 'chinh') veLai(); else ve(false); });
  history.replaceState({ n: 1 }, '');
  ve(true);
  moChao();
  if ('serviceWorker' in navigator && LA_HTTPS) navigator.serviceWorker.register('sw.js').catch(() => { });
})();
