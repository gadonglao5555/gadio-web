'use strict';
// Tiếng ồn song song — sinh bằng Web Audio (không tải tệp nào). Phỏng theo TiengOn.java của bản Android.
(function () {
  const LOAI = [
    { ten: 'Trắng', huy: 'TRẮNG', mau: '#9C9486', mo: 'Đều mọi tần số — xè xè như tivi mất sóng, sáng và chói nhất' },
    { ten: 'Hồng', huy: 'HỒNG', mau: '#D9788C', mo: 'Dịu hơn tiếng trắng, rào rào đều như mưa to' },
    { ten: 'Nâu', huy: 'NÂU', mau: '#8B5A2B', mo: 'Trầm ấm, ù ù như thác xa, gió lớn — lót dưới tiếng nói ít lấn lời nhất' },
    { ten: 'Xanh dương', huy: 'XANH', mau: '#4A86C5', mo: 'Sáng hơn tiếng trắng, xì xì như vòi nước phun' },
    { ten: 'Tím', huy: 'TÍM', mau: '#8E6BBF', mo: 'Rất sáng, gần như chỉ còn tiếng xì cao' },
    { ten: 'Sóng biển', huy: 'BIỂN', mau: '#3E9AA8', mo: 'Sóng dâng lên, vỗ rồi rút, chừng 7–12 giây một con' },
    { ten: 'Mưa', huy: 'MƯA', mau: '#6F8FA8', mo: 'Nền xào xạc, hạt mưa lộp độp rơi ngẫu nhiên' },
    { ten: 'Binaural', huy: '2 TAI', mau: '#C2185B', mo: 'Tai trái 200 Hz, tai phải cao hơn đúng bằng nhịp đã chọn — phải đeo tai nghe' },
    { ten: 'Isochronic', huy: 'NHỊP', mau: '#C2477F', mo: 'Một âm 250 Hz bật tắt đều theo nhịp — nghe loa ngoài cũng được' }
  ];
  const NHIP = [2, 6, 10, 16, 40], TEN_NHIP = ['Delta', 'Theta', 'Alpha', 'Beta', 'Gamma'];
  const GIAY = 30;

  let ctx = null, nguon = null, gain = null, khoa = '';
  const dem = {};

  function moCtx() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      ctx = new C();
      gain = ctx.createGain();
      gain.connect(ctx.destination);
    }
    return ctx;
  }

  function sinh(loai, nhip) {
    const k = loai + ':' + nhip;
    if (dem[k]) return dem[k];
    const sr = ctx.sampleRate, n = sr * GIAY, b = ctx.createBuffer(2, n, sr);
    const L = b.getChannelData(0), R = b.getChannelData(1);
    const w = () => Math.random() * 2 - 1;
    if (loai === 7) {
      for (let i = 0; i < n; i++) { const t = i / sr; L[i] = Math.sin(2 * Math.PI * 200 * t); R[i] = Math.sin(2 * Math.PI * (200 + nhip) * t); }
    } else if (loai === 8) {
      for (let i = 0; i < n; i++) {
        const t = i / sr, pha = (t * nhip) % 1;
        const bao = 0.5 - 0.5 * Math.cos(2 * Math.PI * Math.min(1, pha * 2)); // nửa đầu chu kỳ kêu, mượt hai mép
        L[i] = R[i] = Math.sin(2 * Math.PI * 250 * t) * (pha < 0.5 ? bao : 0);
      }
    } else {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, nau = 0, truoc = 0, truoc2 = 0;
      const hong = x => {
        b0 = 0.99886 * b0 + x * 0.0555179; b1 = 0.99332 * b1 + x * 0.0750759; b2 = 0.96900 * b2 + x * 0.1538520;
        b3 = 0.86650 * b3 + x * 0.3104856; b4 = 0.55000 * b4 + x * 0.5329522; b5 = -0.7616 * b5 - x * 0.0168980;
        const p = b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362; b6 = x * 0.115926; return p * 0.11;
      };
      // sóng biển: chia 30 giây thành các con sóng 7–12 giây, khớp đúng mép vòng lặp
      const song = [];
      if (loai === 5) { let t = 0; while (t < GIAY - 7) { const d = Math.min(GIAY - t, 7 + Math.random() * 5); song.push([t, d]); t += d; } if (t < GIAY) song[song.length - 1][1] += GIAY - t; }
      let s = 0, giot = 0, giotF = 0, giotA = 0;
      for (let i = 0; i < n; i++) {
        const x = w();
        let v;
        if (loai === 0) v = x * 0.35;
        else if (loai === 1) v = hong(x);
        else if (loai === 2) { nau = (nau + x * 0.02) * 0.998; v = nau * 3.2; }
        else if (loai === 3) { v = (x - truoc) * 0.22; truoc = x; }
        else if (loai === 4) { const d = x - truoc; v = (d - truoc2) * 0.12; truoc2 = d; truoc = x; }
        else if (loai === 5) {
          nau = (nau + x * 0.02) * 0.997;
          const t = i / sr; while (s < song.length - 1 && t >= song[s][0] + song[s][1]) s++;
          const p = (t - song[s][0]) / song[s][1];
          const bao = p < 0.55 ? Math.pow(Math.sin(p / 0.55 * Math.PI / 2), 2) : Math.pow(Math.cos((p - 0.55) / 0.45 * Math.PI / 2), 1.5);
          v = (nau * 2.6 + hong(x) * 0.9) * (0.15 + 0.85 * bao);
        } else {
          v = hong(x) * 0.55;
          if (giot <= 0 && Math.random() < 9 / sr) { giot = Math.floor(sr * (0.01 + Math.random() * 0.03)); giotF = 1500 + Math.random() * 3500; giotA = 0.2 + Math.random() * 0.5; }
          if (giot > 0) { v += Math.sin(2 * Math.PI * giotF * giot / sr) * giotA * Math.exp(-giot / (sr * 0.02)) * (giot / (sr * 0.04)); giot--; }
        }
        L[i] = R[i] = v;
      }
      // nối vòng lặp mượt: trộn 50 ms cuối vào đầu, rồi chỉ lặp tới trước đoạn đó
      const m = Math.floor(sr * 0.05);
      for (let i = 0; i < m; i++) { const a = i / m; L[i] = R[i] = L[i] * a + L[n - m + i] * (1 - a); }
      b._het = (n - m) / sr;
    }
    // chuẩn hoá độ to (RMS ~ -20 dBFS)
    let tong = 0; for (let i = 0; i < n; i += 7) tong += L[i] * L[i];
    const rms = Math.sqrt(tong / (n / 7)) || 1, h = 0.1 / rms;
    for (let i = 0; i < n; i++) { L[i] = Math.max(-1, Math.min(1, L[i] * h)); R[i] = Math.max(-1, Math.min(1, R[i] * h)); }
    dem[k] = b;
    return b;
  }

  function heSo(muc) { return muc <= 0 ? 0 : muc >= 100 ? 1 : Math.pow(10, -(100 - muc) * 0.24 / 20); }

  window.ON = {
    LOAI, NHIP,
    tenNhip: nh => { const i = NHIP.indexOf(nh); return (i >= 0 ? TEN_NHIP[i] + ' ' : '') + nh + ' Hz'; },
    ten: (loai, nhip) => (loai === 7 || loai === 8) ? LOAI[loai].ten + ' · ' + ON.tenNhip(nhip) : LOAI[loai].ten,
    coNhip: loai => loai === 7 || loai === 8,
    dangChay: () => !!nguon,
    // phải gọi từ một cú chạm (iOS chỉ cho mở âm thanh sau thao tác của người dùng)
    bat(loai, nhip, muc) {
      moCtx();
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (x) { }
      if (ctx.state !== 'running') ctx.resume();
      const k = loai + ':' + nhip;
      gain.gain.setTargetAtTime(heSo(muc), ctx.currentTime, 0.05);
      if (nguon && khoa === k) return;
      ON.tat(true);
      const s = ctx.createBufferSource();
      s.buffer = sinh(loai, nhip);
      s.loop = true;
      if (s.buffer._het) { s.loopStart = 0; s.loopEnd = s.buffer._het; }
      s.connect(gain);
      s.start();
      nguon = s; khoa = k;
    },
    am(muc) { if (gain) gain.gain.setTargetAtTime(heSo(muc), ctx.currentTime, 0.05); },
    tat() { if (nguon) { try { nguon.stop(); } catch (x) { } nguon.disconnect(); } nguon = null; khoa = ''; },
    moKhoa() { try { moCtx(); if (ctx.state !== 'running') ctx.resume(); } catch (x) { } },
    tiepTuc() { if (ctx && ctx.state !== 'running') ctx.resume(); }
  };
})();
