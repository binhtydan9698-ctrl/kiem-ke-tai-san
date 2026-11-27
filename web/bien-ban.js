/* Biên bản kiểm kê theo đơn vị — tải PDF (người dùng chọn 27/11/2026: "Mẫu gọn do tôi soạn, tải PDF").
   Trang một đơn vị (sheet) › khung "Kết thúc buổi kiểm kê" › nút "Tải biên bản (PDF)". Một tờ A4 dọc (dài thì sang trang):
   đầu văn bản (Phân hiệu, Phòng Hành chính · quốc hiệu, ngày) → tên biên bản, đơn vị → I. Thành phần (đại diện đơn vị, cán bộ có
   mặt, kế toán, cán bộ kiểm kê) → II. Kết quả (bảng tổng hợp) → III. Tài sản chênh lệch (thiếu, thừa, chưa tìm thấy) → IV. Tài sản
   phát sinh → V. Ý kiến của đơn vị (để trống viết tay) → chữ ký 3 bên. Số liệu lấy đúng như trên trang (res, ketQuaKeToan,
   viTriThucTe), chỗ chưa nhập thì để dòng chấm để viết tay. Không có đầu mối, danh bạ, số điện thoại (quy tắc 13).
   Phông Be Vietnam Pro + jsPDF dùng chung với phần in tem (ma-qr.js: temLoad, temFontB64). Tải về ghi lịch sử loại "xuất". */
(function () {
  const g = window;
  const W = 210, H = 297, L = 16, R = 16, T = 14, B = 16, RONG = W - L - R;
  const mm = pt => pt * 0.3528;
  const hai = n => String(n).padStart(2, '0');
  const CHAM = '…………………………………………';

  g.bbTaiDuoc = () => typeof g.temLoad === 'function' && typeof g.temFontB64 === 'function';

  // người đã ghi kết quả của đơn vị (cán bộ kiểm kê): tên đầy đủ, không đổi thành "Bạn"
  function nguoiKiem(list) {
    const s = new Set();
    list.forEach(a => { const by = (S.rows[a.stt] || {}).by; if (by && !/^u_/.test(by)) s.add((NAMES && NAMES[by]) || by); });
    return [...s];
  }
  function ketQua(a) {
    const r = res(a), s = S.rows[a.stt] || {}, x = S.xm[a.stt] || {};
    if (r === 'thieu') return `Thiếu ${a.sl - (+s.tt)}`;
    if (r === 'thua') return `Thừa ${(+s.tt) - a.sl}`;
    return XM_TEXT[x.kq || 'cho'] || 'Chưa tìm thấy';
  }

  g.taiBienBan = async function (uid) {
    const u = UNIT[uid]; if (!u) return;
    const list = BY_UNIT[uid] || [], c = count(list), us = S.units[uid] || {}, ps = S.ps[uid] || [];
    let jsPDF, fonts;
    toast('Đang tạo biên bản…');
    try { ({ jsPDF } = await temLoad('jspdf')); fonts = await temFontB64(); }
    catch (e) { toast('Không tạo được biên bản: ' + ((e && e.message) || 'lỗi tải thư viện') + '. Kiểm tra mạng rồi thử lại.'); return; }
    const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
    doc.addFileToVFS('bb-r.ttf', fonts.r); doc.addFont('bb-r.ttf', 'BB', 'normal');
    doc.addFileToVFS('bb-b.ttf', fonts.b); doc.addFont('bb-b.ttf', 'BB', 'bold');
    doc.setTextColor(20, 20, 20); doc.setDrawColor(90, 90, 90); doc.setLineWidth(0.2);
    let y = T;
    const f = (pt, dam) => { doc.setFont('BB', dam ? 'bold' : 'normal'); doc.setFontSize(pt); return mm(pt) * 1.32; };   // trả về chiều cao một dòng (mm)
    const moTrang = () => { doc.addPage(); y = T; };
    const can = h => { if (y + h > H - B) { moTrang(); return true; } return false; };
    const chu = (s, x, o) => doc.text(String(s), x, y, Object.assign({ baseline: 'top' }, o || {}));
    // đoạn văn có xuống dòng; le = thụt đầu (mm)
    const doan = (s, pt, dam, le, canh) => {
      const lh = f(pt, dam), x = L + (le || 0), w = RONG - (le || 0);
      doc.splitTextToSize(String(s), w).forEach(l => { can(lh); chu(l, canh === 'c' ? W / 2 : x, canh === 'c' ? { align: 'center' } : {}); y += lh; });
    };
    const muc = s => { y += 2.5; can(12); doan(s, 11, true); y += 1; };
    // bảng: cot = [[tiêu đề, rộng mm, 'c' | 'r' | '']], dong = [[ô…]]; sang trang thì vẽ lại hàng tiêu đề
    const bang = (cot, dong, o = {}) => {
      const pt = o.pt || 9, lh = mm(pt) * 1.3, pad = 1.4, tong = cot.reduce((s, x) => s + x[1], 0), k = RONG / tong;
      const rong = cot.map(x => x[1] * k);
      const hang = (o2, dam, nen) => {
        f(pt, dam);
        const ls = o2.map((v, i) => doc.splitTextToSize(String(v ?? ''), rong[i] - 2 * pad));
        const h = Math.max(...ls.map(l => l.length)) * lh + 2 * pad;
        return { ls, h, dam, nen };
      };
      const ve = hg => {
        let x = L;
        hg.ls.forEach((l, i) => {
          if (hg.nen) { doc.setFillColor(236, 236, 236); doc.rect(x, y, rong[i], hg.h, 'F'); }
          doc.rect(x, y, rong[i], hg.h);
          f(pt, hg.dam);
          const al = cot[i][2], tx = al === 'c' ? x + rong[i] / 2 : al === 'r' ? x + rong[i] - pad : x + pad;
          l.forEach((s, j) => doc.text(s, tx, y + pad + j * lh, { baseline: 'top', align: al === 'c' ? 'center' : al === 'r' ? 'right' : 'left' }));
          x += rong[i];
        });
        y += hg.h;
      };
      const dau = hang(cot.map(x => x[0]), true, true);
      can(dau.h + 8); ve(dau);
      dong.forEach((r, i) => {
        const hg = hang(r, o.dam && o.dam(i), false);
        if (can(hg.h)) ve(dau);
        ve(hg);
      });
      y += 2;
    };

    // ---- đầu văn bản ----
    const ngayKiem = us.ngay ? new Date(us.ngay + 'T00:00:00') : new Date();
    const ngayChu = `ngày ${hai(ngayKiem.getDate())} tháng ${hai(ngayKiem.getMonth() + 1)} năm ${ngayKiem.getFullYear()}`;
    const trai = L + RONG * 0.24, phai = L + RONG * 0.71;
    let lh = f(10, false); chu('PHÂN HIỆU TRƯỜNG ĐẠI HỌC FPT', trai, { align: 'center' }); f(10.5, true); chu('CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM', phai, { align: 'center' }); y += lh;
    f(10, false); chu('TẠI ĐÀ NẴNG', trai, { align: 'center' }); f(10.5, true); chu('Độc lập – Tự do – Hạnh phúc', phai, { align: 'center' }); y += lh;
    f(10, true); chu('PHÒNG HÀNH CHÍNH', trai, { align: 'center' }); y += lh;
    doc.line(trai - 14, y + 0.6, trai + 14, y + 0.6); doc.line(phai - 22, y - lh + 1.3, phai + 22, y - lh + 1.3);
    y += 2; f(10, false); chu(`Đà Nẵng, ${ngayChu}`, phai, { align: 'center' }); y += lh + 5;
    doan('BIÊN BẢN KIỂM KÊ TÀI SẢN', 15, true, 0, 'c');
    doan(`Đơn vị: ${u.ten} (sheet ${u.sheet})`, 11, true, 0, 'c');
    doan('Đợt kiểm kê tài sản năm 2026', 10.5, false, 0, 'c');
    y += 3;
    doan(`Hôm nay, ${ngayChu}, Phòng Hành chính cùng đơn vị tiến hành kiểm kê tài sản của ${u.ten} theo sổ sách kế toán (file biên bản kiểm kê ${DATA.file || 'BBKK'}).`, 10.5, false);

    // ---- I. thành phần ----
    muc('I. THÀNH PHẦN');
    const ck = nguoiKiem(list);
    [[`Đại diện đơn vị (${u.dd || 'trưởng đơn vị'}): `, us.daidien],
     ['Cán bộ đơn vị có mặt: ', (us.canbo || []).join(', ')],
     ['Kế toán: ', us.ketoan],
     ['Cán bộ kiểm kê (Phòng Hành chính): ', ck.join(', ')]].forEach(([t, v], i) => doan(`${i + 1}. ${t}${v || CHAM}`, 10.5, false, 4));

    // ---- II. kết quả ----
    muc('II. KẾT QUẢ KIỂM KÊ');
    const slCua = l => l.reduce((s, a) => s + a.sl, 0), theo = r => list.filter(a => res(a) === r);
    const nhom = [['Tổng số tài sản theo sổ sách', list], ['Đủ (kể cả xác nhận theo hồ sơ)', list.filter(a => res(a) === 'du' || res(a) === 'hoso')],
      ['Thiếu so với sổ sách', theo('thieu')], ['Thừa so với sổ sách', theo('thua')], ['Chưa tìm thấy', theo('nf')], ['Chưa kiểm', theo('chua')]];
    bang([['Nội dung', 92, ''], ['Số dòng tài sản', 40, 'r'], ['Số lượng theo sổ (cái)', 46, 'r']],
      nhom.map(([t, l]) => [t, nf.format(l.length), nf.format(slCua(l))]).concat([['Tài sản phát sinh (có thực tế, không có trong sổ)', nf.format(ps.length), nf.format(ps.reduce((s, p) => s + (+p.sl || 0), 0))]]),
      { pt: 9.5, dam: i => i === 0 });

    // ---- III. chênh lệch ----
    const TT = { thieu: 1, thua: 2, nf: 3 }, lech = list.filter(a => TT[res(a)]).sort((a, b) => TT[res(a)] - TT[res(b)] || a.stt - b.stt);
    muc(`III. TÀI SẢN CHÊNH LỆCH SO VỚI SỔ SÁCH (${nf.format(lech.length)})`);
    if (lech.length) bang([['STT', 14, 'c'], ['Mã TSCĐ', 20, ''], ['Tên tài sản', 47, ''], ['Sổ sách', 13, 'r'], ['Thực tế', 13, 'r'], ['Kết quả', 24, ''], ['Vị trí thực tế', 24, ''], ['Ghi chú', 33, '']],
      lech.map(a => { const k = ketQuaKeToan(a), s = S.rows[a.stt] || {}; return [a.stt, a.ma || '', a.ten, nf.format(a.sl), res(a) === 'nf' ? '0' : nf.format(+s.tt || 0), ketQua(a), k.vt || '', k.gc || '']; }));
    else doan('Không có tài sản chênh lệch so với sổ sách.', 10.5, false, 4);
    if (c.chua) doan(`Còn ${nf.format(c.chua)} tài sản chưa kiểm (danh sách xem trên app, trang sheet ${u.sheet}).`, 10, false, 4);

    // ---- IV. phát sinh ----
    muc(`IV. TÀI SẢN PHÁT SINH (${nf.format(ps.length)})`);
    if (ps.length) bang([['#', 9, 'c'], ['Mô tả', 92, ''], ['Số lượng', 18, 'r'], ['Phòng', 28, ''], ['Tình trạng', 31, '']],
      ps.map((p, i) => [i + 1, p.mo_ta || '', nf.format(+p.sl || 0), p.phong || '', (COND.find(x => x[0] === p.cond) || [])[1] || '']));
    else doan('Không có.', 10.5, false, 4);

    // ---- V. ý kiến ----
    muc('V. Ý KIẾN CỦA ĐƠN VỊ');
    for (let i = 0; i < 3; i++) { can(8); doc.setLineDashPattern([0.5, 1.3], 0); doc.line(L + 4, y + 6, W - R, y + 6); doc.setLineDashPattern([], 0); y += 8; }   // dòng chấm để viết tay
    y += 1;
    doan('Biên bản kết thúc lúc ……… giờ ……… cùng ngày; các thành phần đã đọc lại, thống nhất nội dung và cùng ký tên dưới đây.', 10.5, false);

    // ---- chữ ký ----
    y += 4; can(46);
    const cotK = [[`ĐẠI DIỆN ĐƠN VỊ`, us.daidien], ['KẾ TOÁN', us.ketoan], ['ĐẠI DIỆN PHÒNG HÀNH CHÍNH', ck.length === 1 ? ck[0] : ck.includes(ME) ? ME : '']];
    const rk = RONG / 3, y0 = y;
    cotK.forEach(([t, ten], i) => {
      const cx = L + rk * i + rk / 2; y = y0;
      f(10, true); chu(t, cx, { align: 'center' }); y += mm(10) * 1.4;
      f(9.5, false); chu('(Ký, ghi rõ họ tên)', cx, { align: 'center' }); y += 26;
      if (ten) { f(10.5, true); doc.splitTextToSize(String(ten), rk - 4).forEach(l => { chu(l, cx, { align: 'center' }); y += mm(10.5) * 1.3; }); }
    });

    // ---- chân trang ----
    const nay = new Date(), luc = `${hai(nay.getHours())}:${hai(nay.getMinutes())} ${hai(nay.getDate())}/${hai(nay.getMonth() + 1)}/${nay.getFullYear()}`, n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i); f(8, false); doc.setTextColor(110, 110, 110);
      doc.text(`Biên bản kiểm kê tài sản 2026 · ${u.ten} · lập từ app Quản lý tài sản lúc ${luc}`, L, H - 9, { baseline: 'top' });
      doc.text(`Trang ${i}/${n}`, W - R, H - 9, { baseline: 'top', align: 'right' });
      doc.setTextColor(20, 20, 20);
    }

    const ten = `Bien-ban-kiem-ke-${slugify(u.sheet || u.id)}-${nay.getFullYear()}${hai(nay.getMonth() + 1)}${hai(nay.getDate())}.pdf`;
    const url = URL.createObjectURL(doc.output('blob')), a = document.createElement('a');
    a.href = url; a.download = ten; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
    try { logEvent({ kind: 'xuat', u: uid, title: 'Tải biên bản kiểm kê (PDF): ' + u.ten, lines: [`${nf.format(c.tong)} tài sản · ${nf.format(lech.length)} chênh lệch · ${nf.format(ps.length)} phát sinh · ${n} trang`, ten] }); } catch (e) { }
    toast(`Đã tải biên bản (${n} trang) — in ra để các bên ký`);
    return { trang: n, ten };
  };
})();
