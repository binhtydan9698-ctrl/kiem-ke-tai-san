// Sao lưu toàn bộ kết quả kiểm kê trên Supabase về máy (npm run sao-luu).
// File lưu ở sao-luu/kiemke-<ngày-giờ>.json — thư mục này KHÔNG đưa lên GitHub (.gitignore).
// Chỉ đọc, không sửa/xoá gì trên Supabase.
// Đã bật đăng nhập (supabase/dang-nhap.sql): dữ liệu chỉ thành viên đọc được → chạy kèm tài khoản, chỉ đặt tạm khi chạy lệnh:
//   PowerShell:  $env:KIEMKE_TEN='<tên đăng nhập>'; $env:KIEMKE_MK='<mật khẩu>'; npm run sao-luu
//   (KHÔNG ghi tên/mật khẩu vào file nào trong repo.) Có đăng nhập thì sao lưu thêm Danh bạ và TỆP ẢNH tài sản.
// Tệp ảnh (người dùng chọn 27/11/2026 "Sao lưu cả tệp ảnh về máy"): tải mọi ảnh có trong danh sách ảnh (col anh, ảnh của tài sản mới
// col moi) từ kho riêng tư anh-tai-san về sao-luu/anh-tai-san/<đường dẫn trong kho> (ảnh lớn + ảnh nhỏ). Ảnh đã có trên máy thì
// bỏ qua (tên tệp ảnh không bao giờ dùng lại) nên lần sau chỉ tải ảnh mới. Không muốn tải ảnh lần này: $env:KIEMKE_KHONG_ANH='1'.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, docTatCa, docBang, trangThaiDangNhap, dangNhapToken, supabaseConfig } from './cau-hinh.mjs';

const KHO = 'anh-tai-san';

// mọi đường dẫn ảnh nhắc tới trong dữ liệu (ảnh của tài sản trong sổ + ảnh của tài sản mới)
export function duongDanAnh(docs) {
  const s = new Set();
  const them = l => (Array.isArray(l) ? l : []).forEach(x => { if (x && typeof x === 'object') [x.p, x.n].forEach(p => { if (typeof p === 'string' && p) s.add(p); }); });
  docs.forEach(d => { if (d.col === 'anh') them(d.data && d.data.ds); else if (d.col === 'moi') them(d.data && d.data.anh); });
  return [...s].sort();
}
// chỉ nhận đường dẫn gọn trong kho (chữ, số, . _ - /, không có "..") — dữ liệu do người dùng ghi, không để ghi ra ngoài thư mục sao lưu
export const duongHopLe = p => /^[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/.test(p) && !p.split('/').some(x => x === '..' || x === '.');

export async function taiAnh(ds, token, thuMuc, o = {}) {
  const { url, key } = o.cfg || supabaseConfig(), laTep = o.fetch || fetch, kq = { moi: 0, co: 0, loi: [], boQua: [], bytes: 0 };
  const goc = path.resolve(thuMuc);
  const viec = ds.slice();
  async function mot() {
    for (let p; (p = viec.shift()) != null;) {
      if (!duongHopLe(p)) { kq.boQua.push(p); continue; }
      const dich = path.resolve(goc, ...p.split('/'));
      if (!dich.startsWith(goc + path.sep)) { kq.boQua.push(p); continue; }
      try { const st = fs.statSync(dich); if (st.size > 0) { kq.co++; kq.bytes += st.size; continue; } } catch (e) { }
      try {
        const r = await laTep(`${url}/storage/v1/object/authenticated/${KHO}/${p.split('/').map(encodeURIComponent).join('/')}`, { headers: { apikey: key, Authorization: 'Bearer ' + token } });
        if (!r.ok) { kq.loi.push(`${p} (lỗi ${r.status})`); continue; }
        const buf = Buffer.from(await r.arrayBuffer());
        if (!buf.length) { kq.loi.push(`${p} (tệp rỗng)`); continue; }
        fs.mkdirSync(path.dirname(dich), { recursive: true });
        fs.writeFileSync(dich + '.tam', buf); fs.renameSync(dich + '.tam', dich);   // ghi xong mới đổi tên: mất mạng giữa chừng không để lại tệp hỏng
        kq.moi++; kq.bytes += buf.length;
      } catch (e) { kq.loi.push(`${p} (${(e && e.message) || 'lỗi mạng'})`); }
    }
  }
  await Promise.all(Array.from({ length: Math.min(4, viec.length) }, mot));
  return kq;
}

const MB = b => (b / 1024 / 1024).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' MB';

if (!process.env.KIEMKE_THU_SAO_LUU) {   // (bộ thử nạp file này để thử riêng phần tải ảnh, không chạy sao lưu thật)
  const tt = await trangThaiDangNhap();
  const token = await dangNhapToken();
  if (tt.da_cai && !token) {
    console.log('✗ Supabase đã bật đăng nhập: chỉ thành viên đọc được dữ liệu. Chạy lại kèm tài khoản (chỉ đặt tạm, không lưu vào repo):');
    console.log("    $env:KIEMKE_TEN='<tên đăng nhập>'; $env:KIEMKE_MK='<mật khẩu>'; npm run sao-luu");
    process.exitCode = 1;
  } else {
    const docs = await docTatCa(token);
    const danhBa = tt.da_cai && token ? await docBang('danh_ba', '*', token, 'ho_ten') : null;
    if (!docs.length) {
      console.log('✗ Không đọc được bản ghi nào' + (tt.da_cai ? ' (tài khoản chưa có quyền, hoặc đã bị khoá)' : '') + ': KHÔNG ghi file sao lưu rỗng.');
      process.exitCode = 1;
    } else {
      const d = new Date(), p = n => String(n).padStart(2, '0');
      const ten = `kiemke-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}.json`;
      const dir = path.join(ROOT, 'sao-luu');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, ten), JSON.stringify({ luc: d.toISOString(), soBanGhi: docs.length, docs, ...(danhBa ? { danhBa } : {}) }, null, 1));
      const dem = docs.reduce((m, x) => (m[x.col] = (m[x.col] || 0) + 1, m), {});
      console.log(`Đã sao lưu ${docs.length} bản ghi${danhBa ? ` và ${danhBa.length} người trong Danh bạ` : ''} → sao-luu/${ten}`);
      console.log('  ' + Object.entries(dem).map(([k, v]) => `${k}: ${v}`).join(' · '));
      // tệp ảnh tài sản (kho riêng tư: cần đăng nhập)
      const ds = duongDanAnh(docs);
      if (!ds.length) console.log('Ảnh tài sản: chưa có ảnh nào trong danh sách.');
      else if (process.env.KIEMKE_KHONG_ANH) console.log(`Ảnh tài sản: bỏ qua lần này (KIEMKE_KHONG_ANH) — ${ds.length} tệp trong danh sách.`);
      else if (!token) console.log(`Ảnh tài sản: cần chạy kèm tài khoản mới tải được ${ds.length} tệp ảnh (kho ảnh riêng tư).`);
      else {
        console.log(`Ảnh tài sản: ${ds.length} tệp (ảnh lớn + ảnh nhỏ), đang tải ảnh chưa có trên máy…`);
        const kq = await taiAnh(ds, token, path.join(dir, KHO));
        console.log(`  ${kq.moi} tệp mới tải · ${kq.co} tệp đã có từ lần trước · tổng ${MB(kq.bytes)} → sao-luu/${KHO}/`);
        if (kq.boQua.length) console.log(`  ⚠ bỏ qua ${kq.boQua.length} đường dẫn lạ (không đúng dạng của app): ${kq.boQua.slice(0, 5).join(', ')}`);
        if (kq.loi.length) { console.log(`  ✗ ${kq.loi.length} tệp chưa tải được (ảnh đã xoá khỏi kho hoặc mạng chập chờn — chạy lại lệnh để tải nốt): ${kq.loi.slice(0, 5).join('; ')}`); process.exitCode = 1; }
      }
    }
  }
}
