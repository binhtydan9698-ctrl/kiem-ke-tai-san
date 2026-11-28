# Hướng dẫn cho trợ lý lập trình (AGENTS.md)

Antigravity IDE (và các trợ lý khác) tự đọc file này cho mọi thao tác trong dự án. Đọc theo thứ tự:
1. **Quy tắc vàng** (ngay dưới): những điều không bao giờ được làm sai, mỗi điều một dòng.
2. **Quy tắc chi tiết** (mục cùng số): lý do, ngày người dùng chốt, cách làm đúng; cuối mục là các quyết định khác của người dùng.
3. Viết mã trang: [web/AGENTS.md](web/AGENTS.md) · bảo mật: [BAO-MAT.md](BAO-MAT.md) · quy trình từng việc: `.agents/skills/`.

## Quy tắc vàng

Cột "Ai giữ": **Máy** = có bước kiểm tra tự động báo ✗ khi làm sai (ghi rõ bước của `npm test`, kịch bản của `npm run thu-giao-dien`);
**Trợ lý** = máy không kiểm được, trợ lý phải tự giữ. `npm test` bước 7 soát chính bảng này: bước và kịch bản ghi ở đây phải có thật,
quy tắc nào cũng phải có mục chi tiết cùng số.

| # | Quy tắc vàng | Ai giữ |
|---|---|---|
| 1 | Trả lời, giao diện, chú thích mã, commit: **tiếng Việt, lời thường** (người dùng không phải lập trình viên) | Trợ lý |
| 2 | Việc là **quyết định của người dùng** (quy tắc, dữ liệu, cách hiểu chưa rõ) thì **hỏi, kèm gợi ý**; chỉ làm gợi ý được đồng ý; lỗi nhỏ thì tự sửa | Trợ lý |
| 3 | **Không ghi / xoá dữ liệu trên Supabase, không `git push --force`, không xoá lịch sử git** khi chưa được người dùng đồng ý rõ | Trợ lý · Máy: bộ thử giao diện không gửi gì tới Supabase |
| 4 | **Bảo mật theo BAO-MAT.md**: không để mật khẩu, khoá bí mật, email cá nhân, danh bạ vào repo, commit, bộ nhớ | Máy: npm test bước 6; thử giao diện `dang-nhap`, `ma-hoa` · Trợ lý: mật khẩu người dùng gửi |
| 5 | File Excel BBKK là **nguồn duy nhất** của danh sách tài sản; **không tự sửa file Excel**, không sửa tay `dist/` | Máy: npm test bước 1, 7 · Trợ lý |
| 6 | **Xuất cho kế toán giữ nguyên file BBKK gốc**: chỉ thêm 3 cột cuối + sheet "Tài sản phát sinh"; cột "Thực tế" để trống | Máy: npm test bước 3; thử giao diện `xuat-goc` |
| 7 | **Kết quả kiểm lưu theo Mã TSCĐ, không theo STT**; không đổi cách tạo khoá khi chưa có bước chuyển dữ liệu cũ | Máy: npm test bước 2; thử giao diện `ket-qua` |
| 8 | **Mã QR** = đường link `…/#ts-<Mã TSCĐ>` mở đúng một tài sản; không đổi dạng link (tem đã dán phải còn dùng được) | Máy: npm test bước 4, 7; thử giao diện `quet-ma`, `in-tem` |
| 9 | **Sổ mã QR không bao giờ mất mã**, không cấp lại mã cho tài sản khác; **lệch 1 chữ là 2 tài sản** (cùng mã lệch thông tin → chặn in tem) | Máy: npm test bước 5 |
| 10 | **Kế toán đổi Mã TSCĐ: vẫn là tài sản đó**; tem mang mã cũ vẫn mở đúng tài sản | Máy: npm test bước 5; thử giao diện `doi-ma` |
| 11 | **Phòng đã có trên app không xoá, không đổi tên**; danh mục phòng chỉ để thêm phòng chưa có | Máy: npm test bước 2; thử giao diện `phong-ban` |
| 12 | **"Xong" chỉ khi đủ hết hoặc 0/0**; còn thiếu, thừa, chưa tìm thấy thì không hiện xong | Máy: thử giao diện `phong-ban` |
| 13 | **Đầu mối, danh bạ không vào file "Xuất cho kế toán"**; số điện thoại chỉ ở Danh bạ (cần đăng nhập) | Máy: thử giao diện `chung`, `dang-nhap` |
| 14 | Mọi thay đổi dữ liệu kiểm kê đi qua **`save()`** để có lịch sử; mỗi tài liệu ghi lần lượt; không ghi khi đang vẽ trang | Trợ lý · Máy (gián tiếp): thử giao diện soát lịch sử ghi đúng từng thao tác |
| 15 | **Trước khi báo "xong"**: `npm test`, thử giao diện, đưa lên web, `npm run kiem-tra-web`; nói rõ điều đã làm và điều chưa kiểm được | Trợ lý |
| 16 | **Thông số quản lý** (dung lượng, giới hạn gói, số liệu vận hành) **chỉ tài khoản Quản trị thấy**; tài khoản thường không thấy, máy chủ cũng không trả | Máy: thử giao diện `anh` · Trợ lý: chức năng mới |
| 17 | **Lịch sử là căn cứ giám sát**: máy chủ đóng dấu người làm (không giả được), không ai sửa / xoá lịch sử; quản trị xem mọi người, người khác chỉ xem của mình; cảnh báo **không chặn** thao tác | Máy: npm test bước 6; thử giao diện `giam-sat` · Trợ lý: thao tác mới phải có câu lịch sử |

## Dự án

Trang **Quản lý tài sản** của Phòng Hành chính, Phân hiệu ĐH FPT Đà Nẵng. Trang tĩnh (HTML + JS thuần) trên Vercel, kết quả kiểm
lưu chung trên Supabase, danh sách tài sản lấy từ file Excel biên bản trong `dữ liệu cập nhật/` (dùng chung cho mọi phần).

- Web: https://quan-ly-tai-san-fptudn.vercel.app (tên cũ kiem-ke-tai-san-sigma.vercel.app vẫn mở được) · Repo: https://github.com/binhtydan9698-ctrl/kiem-ke-tai-san

Gồm 4 phần chính (trang chủ `#trang-chu`):
- **Kiểm kê tài sản 2026** (đang dùng): mọi trang `#tong-quan`, `#don-vi`, `#vi-tri`, `#dv-…`, `#phong-…`, `#xac-minh`,
  `#xuat`, trang một tài sản `#ts-…`, `#ket-qua` / `#ket-qua-lech` (tài sản đã kiểm / lệch số lượng của cả trường),
  `#tong-hop` **Tổng hợp toàn bộ tài sản**; mã trong `web/index.html`.
- **Quản lý mã QR tài sản** (`#ma-qr`, mã trong `web/ma-qr.js`): in tem mã QR (chọn tài sản, chỉnh mẫu tem, xem trước,
  tải PDF / ảnh PNG / Excel, CSV / In ngay) và **Sổ mã QR**. Quét tem bằng nút Quét mã mở thẳng trang tài sản `#ts-<khoá>`
  trong phần Kiểm kê.
- **Lịch sử** (chung cho cả app): `#lich-su` Thao tác trên app — **giám sát hoạt động tài khoản** (quy tắc 17, `web/giam-sat.js`) · `#nhap-so` Nhập sổ (tài sản vào sổ
  khi nào, từ kế toán qua file BBKK hay cán bộ Hành chính ghi nhận phát sinh) · `#ly-lich` / `#ly-lich-<khoá>` Lý lịch tài sản
  (dòng thời gian: bắt đầu sử dụng → vào sổ trên app → mọi thao tác → xoá khỏi BBKK).
- **Chung** (người dùng thêm 15/11/2026, mã trong `web/chung.js`): `#khau-hao` Khấu hao (tài sản đã hết và sắp hết khấu hao
  trong 12 tháng tới, để gom đi thanh lý; Tải Excel danh sách) · `#dau-moi` Đầu mối quản lý tài sản theo sheet (tên, chức vụ,
  email công việc; quy tắc 13) · `#danh-ba` Danh bạ (cần đăng nhập: họ tên, chức vụ, đơn vị, số điện thoại, email, ghi chú; bảng
  `danh_ba`; số điện thoại tự hiện kèm đầu mối khi cùng email / họ tên) · `#quan-ly` Quản lý ứng dụng (`web/dang-nhap.js`: tài
  khoản của tôi, đổi mật khẩu, đăng xuất; quản trị: thêm / khoá thành viên, đặt quyền, đặt lại mật khẩu — nơi phát triển tiếp phần
  quản lý ứng dụng) · `#anh-tai-san` **Ảnh tài sản** (mục thứ 5, người dùng thêm 17/11/2026, mã trong `web/anh.js`: nơi quản lý toàn bộ
  ảnh tài sản, cần đăng nhập) · `#tai-san-moi` **Tài sản mới** (người dùng thêm 17/11/2026, mã trong `web/tai-san-moi.js`: cán bộ mua
  sắm, giảng viên… tạo tài sản vừa mua kèm ảnh; mục "Quyết định khác").
- Cả app phải **đăng nhập** (quy tắc 4); mỗi dòng tài sản có **nút ⋯** (mã QR + ảnh tài sản, mục "Quyết định khác").
- Đầu trang 2 tầng: logo FPT University (`web/img/logo-fpt-university.png`, về trang chủ) · 4 phần chính [Kiểm kê | Mã QR |
  Lịch sử | Chung] (mỗi phần nhớ trang đang xem dở) · Quét mã · người dùng; tầng dưới là menu con của phần đang mở. Điện thoại:
  thanh dưới cùng [Kiểm kê · Mã QR · Quét mã · Lịch sử · Chung], về trang chủ bằng logo. Trang tài sản, sheet, phòng có nút "In tem mã QR…"
  mở phần Mã QR lọc sẵn (`qrOpen()`); phần Mã QR và Lịch sử có link ngược về Kiểm kê.

## Lệnh

| Lệnh | Việc |
|---|---|
| `npm install` | Cài thư viện (lần đầu) |
| `npm test` | Build từ Excel + soát dữ liệu + đối chiếu sheet "Tổng hợp" với các sheet con + chạy thử xuất Excel kế toán (so từng ô, từng byte với file gốc) + mã QR, Sổ mã QR, bảo mật, bộ quy tắc. **Chạy sau mọi thay đổi.** |
| `npm run dev` | Build rồi mở máy chủ xem thử http://localhost:3000 (chạy nền; sửa `web/` thì chạy lại) |
| `npm run day-len-web` | Kiểm tra rồi commit + push riêng thư mục dữ liệu Excel |
| `npm run kiem-tra-web` | Sau khi push: đợi Vercel, soát trang thật + Supabase (chỉ đọc) |
| `npm run sao-luu` | Sao lưu kết quả Supabase (và Danh bạ) về `sao-luu/` + **tệp ảnh tài sản** về `sao-luu/anh-tai-san/` (chỉ tải ảnh chưa có; bỏ qua lần này: `$env:KIEMKE_KHONG_ANH='1'`) (chỉ đọc). Đã bật đăng nhập: người dùng tự đặt tạm `$env:KIEMKE_TEN`, `$env:KIEMKE_MK` khi chạy |
| `npm run thu-giao-dien` | Thử giao diện tự động trên Edge/Chrome chạy ngầm (đầu trang, quét mã, in tem + đọc lại mã, lịch sử, quét liên tục, đổi mã, phòng / phòng ban, kết quả, tài sản thất lạc, tài sản ở nhiều phòng, sắp xếp nhanh, biểu đồ tiến độ, đủ tất cả nhanh, mất mạng (máy chủ giả trong trang), xuất cho kế toán, Chung, đăng nhập giả, ảnh, mã hoá, trợ năng WCAG 2.2 AA, điện thoại), chế độ chỉ lưu trên máy, KHÔNG đụng Supabase. **Chạy sau mọi thay đổi giao diện.** |
| `npm run theo-doi-supabase` | Đọc thử Supabase (chỉ đọc). GitHub Actions chạy mỗi sáng 8h (`.github/workflows/theo-doi-supabase.yml`): giữ Supabase không bị tạm dừng; không đọc được thì lần chạy báo lỗi → GitHub gửi mail tới email nhận thông báo của tài khoản chủ repo (người dùng muốn nhận ở địa chỉ email công việc, không ghi địa chỉ vào repo công khai). |

## Skills trong `.agents/skills/`

- `xem-thu-cuc-bo` — chạy và kiểm tra trang trên máy
- `cap-nhat-du-lieu-excel` — thay/sửa file Excel và đưa lên web
- `trien-khai-len-web` — commit, push, xác nhận Vercel
- `du-lieu-ket-qua-supabase` — xem/sao lưu/chuyển đổi kết quả kiểm trên Supabase
- `bao-mat` — **bảo mật, riêng tư, tài khoản đăng nhập** (bộ quy tắc đầy đủ: `BAO-MAT.md`): đọc trước mọi thay đổi đụng tới đăng
  nhập, quyền, SQL Supabase, khoá, dữ liệu cá nhân, CSP / tiêu đề bảo mật

## Luồng dữ liệu

1. `dữ liệu cập nhật/*.xlsx` là nguồn duy nhất của danh sách tài sản (biên bản gốc: mỗi đơn vị một sheet + "Xem lại" + "Tổng hợp").
2. `npm run build` (`scripts/build.mjs`) đọc Excel → `dist/data/assets.js` (`window.KIEMKE_DATA = {version, file, sheets, rows, phong}`),
   `dist/data/version.json`, `dist/data/goc.xlsx`, chép `web/` → `dist/`; cập nhật Sổ mã QR → `dist/data/so-ma-qr.js`
   (`window.KIEMKE_SO_QR = {capNhat, files, dang: {khoá: [lúc vào sổ, file]}, xoa: {khoá: thông tin lúc còn trong sổ}, chan, sang: {mã cũ: mã mới}}`).
   Mỗi dòng: `[stt, ma, ten, sl, ngay(yyyy-mm-dd), gia, gc(đơn vị), vt(vị trí), key, sheet, dòngExcel, nhómLẻ]`.
   `nhómLẻ` = tên sheet lẻ ("Xem lại phân bổ" / "Xem lại" / "Chưa có ghi chú", theo thứ tự ưu tiên `REVIEW_SHEETS`
   trong `web/excel-rules.js`) hoặc `''`. Tài sản sheet lẻ là tài sản **chưa có vị trí** (chưa rõ vì sao kế toán đưa vào
   sổ, ai mua): trang xếp vào 3 nhóm riêng (id `XLPB`, `XL`, `CBG`), luôn để "Chưa có vị trí" (bỏ qua cột Vị trí Excel,
   chỉ hiện làm gợi ý) cho tới khi cán bộ kiểm trực tiếp rồi phân bổ vào các sheet đơn vị GD … FSC3.
   `phong` = danh mục phòng bổ sung (quy tắc 11).
3. `web/index.html` dựng `ASSETS` từ `KIEMKE_DATA.rows`. Trạng thái kiểm kê trong `S = {rows, xm, units, ps, dm, anh, moi}`:
   - `S.rows[stt]`: kết quả từng tài sản `{tt, nf, hs, phong, dv, cond, sd, note, at, by}` — `cond` = Tình trạng (hư hỏng ra sao,
     `COND`), `sd` = Trạng thái sử dụng (`SUDUNG`: '' Đang sử dụng, kho, sua, muon, cho_tl, da_tl, bg), hai mục TÁCH RIÊNG.
     `dv` = **phòng ban hiện tại** khi cán bộ đổi ở ô "Phòng ban" (mục "Quyết định khác"): `a.unit0` = phòng ban theo Excel,
     `a.unit` (getter) = `dv` hoặc `unit0`; `BY_UNIT` dựng lại trong `refreshRooms()` (chi tiết: web/AGENTS.md).
     `pp` = **phần ở phòng khác** `{phòng: số cái}` khi một tài sản ở nhiều phòng (mục "Quyết định khác"): `phong` = phòng chính, `tt` = tổng
     thấy ở mọi phòng (null: phòng chính chưa kiểm), số ở phòng chính = `tt` − tổng `pp`.
   - `S.xm[stt]`: mục "Tài sản thất lạc" (`#xac-minh`, hỏi đại diện phòng ban) `{kq, cach, phanhoi, phong, truoc}` — `truoc` = số đã
     thấy trước khi ghi "Đã tìm thấy" (bỏ "Đã tìm thấy" vì chọn nhầm thì trả về số này). Trang gồm tài sản "Không thấy" và tài sản đếm thiếu.
   - `S.units[id]`: buổi kiểm của đơn vị · `S.ps[key]`: tài sản phát sinh
   - `S.anh[stt]`: danh sách ảnh của tài sản `{ds: [{p: đường dẫn ảnh, n: ảnh nhỏ, at, by}]}` (col `anh`, khoá Mã TSCĐ như `rows`);
     tệp ảnh nằm ở kho `anh-tai-san` (`ts/<khoá>/…jpg`), không vào file cho kế toán, `npm run sao-luu` lưu danh sách và tải tệp ảnh về `sao-luu/anh-tai-san/` (người dùng chọn 27/11/2026; ảnh đã có thì bỏ qua; npm test bước 6 soát chỉ đọc, không ghi ra ngoài thư mục).
   - `S.moi[mã tài sản mới]`: tài sản mới tạo trên app (col `moi`, mỗi tài sản một tài liệu) `{ten, sl, phong, dv, ma, ngay, gia,
     ghi_chu, anh:[…], uid, tao_boi, by, at, noi?}`; ảnh ở `moi/<mã>/…jpg`. Vào sổ khi `ma` (hoặc `noi` quản trị nối tay) có trong file BBKK.
4. Đồng bộ: `save()` so `S` với `LAST` rồi ghi từng tài liệu qua `DB.doc(path).set()`; `listen(col)` nhận thay đổi.
   Mọi tài liệu chờ gửi (kể cả lịch sử) giữ trong máy `CHO` (localStorage `KEY+'.choGui.<uid>'`) tới khi máy chủ nhận: mất mạng / đóng trang
   không mất; gửi bù qua `choGuiLai()` — đọc bản trên máy chủ trước, người khác đã sửa thì giữ bản của họ và báo (mục "Quyết định khác").
   `web/supabase-db.js` cung cấp `DB` (giả lập API `db` của Claude artifact) trên bảng `kiemke_docs(col, id, data)`.
5. "Xuất cho kế toán" (`web/export.js`) chèn 3 cột kết quả vào cuối mọi sheet danh sách của `data/goc.xlsx` (cột Thực tế để trống) + sheet
   "Tài sản phát sinh"; còn lại giữ nguyên file gốc (quy tắc 6).
6. Lịch sử thao tác (trang `#lich-su`): `save()` → `logChanges()` so `S` với lần lưu trước, ghi mỗi thao tác 1 bản ghi
   `col='log'` (ai, máy nào, lúc nào, trước → sau) qua hàng đợi `WR`, kèm bản sao 1000 dòng trong localStorage.
   Trang chỉ đọc `log` khi mở trang Lịch sử (`DB.recent()`), không tải lúc mở trang. Lý lịch tài sản đọc `log` theo đúng
   một khoá (`DB.recent('log',{key})`: dòng có `key` hoặc dòng gộp có `keys` chứa khoá). Thao tác nhiều tài sản (gộp, in tem)
   phải ghi `keys` để lý lịch từng tài sản thấy được. Tài sản phát sinh lưu thêm `at`, `by` (trang Nhập sổ).
7. Chung: `S.dm[mã sheet]` = đầu mối `{ten, cv, email, at, by}` (col `dm` trên Supabase, id = mã sheet trong `UNITS`; lịch sử
   loại "Đầu mối (Chung)"). Khấu hao **tạm tính**: file BBKK chưa có số năm khấu hao → `ngày bắt đầu sử dụng + N năm`, N do
   người xem tích chọn (3–10, mặc định 5, nhớ trên máy); không tính công trình, xây lắp, phần mềm (`a.hoso`). Khi người dùng
   có số năm thật từ kế toán thì bổ sung (người dùng đang kiểm tra lại — nhắc khi được hỏi).
8. Nạp trang (BAO-MAT.md): `index.html` KHÔNG nạp thẳng dữ liệu; mã chính nằm trong `<script type="text/plain" id="kiemke-app">`.
   `web/dang-nhap.js` (`napVaChay`) đọc `data/version.json`: `ma_hoa=false` → nạp `data/assets.js`, `data/so-ma-qr.js`;
   `ma_hoa=true` (build trên Vercel có biến `KIEMKE_KHOA_DU_LIEU`) → đăng nhập, lấy khoá `khoa_du_lieu()`, giải mã `data/*.enc`
   (AES-256-GCM, `scripts/ma-hoa.mjs`) → rồi mới chạy mã chính. Build chèn CSP (dấu băm của khối mã chính) vào `dist/index.html`.

## Quy tắc chi tiết

Số mục trùng với số trong bảng Quy tắc vàng.

### 1. Tiếng Việt, lời thường

Người dùng là cán bộ hành chính, **không phải lập trình viên**, làm việc bằng **tiếng Việt**: trả lời, giao diện,
chú thích code, thông điệp commit đều bằng tiếng Việt; giải thích bằng lời thường, tránh thuật ngữ khi không cần.

### 2. Hỏi khi cần người dùng quyết, luôn đưa gợi ý

Người dùng dặn 15/11/2026: chỗ nào là quyết định của người dùng (quy tắc, dữ liệu, cách hiểu chưa rõ — vd. kế toán đổi Mã TSCĐ
thì 1 mã QR hay 2 mã QR) thì hỏi, đừng tự chọn. Thấy điều có thể làm tốt hơn thì nêu gợi ý (người dùng đánh giá cao, rất cần),
nhưng chỉ làm gợi ý nào người dùng đồng ý. Lỗi nhỏ thì tự sửa (chỉ hỏi khi quan trọng).

### 3. Dữ liệu chung trên Supabase, lịch sử git

- Không ghi/xoá dữ liệu trên Supabase, không `git push --force`, không xoá lịch sử git khi chưa được người dùng đồng ý rõ.
- Bộ thử giao diện chạy ở chế độ chỉ lưu trên máy (máy soát: không có yêu cầu nào gửi tới Supabase); `npm run kiem-tra-web`,
  `npm run sao-luu`, `npm run theo-doi-supabase` chỉ đọc. Kiểm tra trên web thật thì chỉ đọc, không bấm nút ghi dữ liệu chung.

### 4. Bảo mật, riêng tư, tài khoản đăng nhập

- **Bảo mật và riêng tư: theo `BAO-MAT.md`** (người dùng yêu cầu 15/11/2026, lập từ các thư viện đã cấp phép: ui-ux-pro-max, Supabase).
  Gặp chỗ chưa có quy tắc thì hỏi người dùng, không chọn cách lỏng hơn.
- **Mật khẩu, tài khoản:** KHÔNG BAO GIỜ ghi mật khẩu (kể cả mật khẩu người dùng gửi trong chat), email cá nhân hay khoá
  `service_role` vào repo, file cấu hình, bộ nhớ hay lệnh commit. Tài khoản quản trị do người dùng tự tạo trên màn hình "Tạo tài
  khoản quản trị"; mật khẩu do Supabase Auth giữ. Việc cần tài khoản (sao lưu, kiểm tra) dùng biến môi trường `KIEMKE_TEN` /
  `KIEMKE_MK` người dùng tự đặt tạm khi chạy lệnh. Muốn đổi quyền / bảng đăng nhập: sửa `supabase/dang-nhap.sql` và nhờ người
  dùng chạy lại; trang phải giữ chạy được khi SQL chưa chạy (`trangThai()` → `da_cai:false`).
- `web/config.js` chỉ chứa khoá **publishable/anon** (công khai). Không bao giờ đưa khoá `secret`/`service_role` vào repo.
- Repo (người dùng muốn chuyển sang **riêng tư** 15/11/2026; coi như vẫn có thể bị lộ): không commit `sao-luu/`, `.gemini/`,
  `.env`, dữ liệu cá nhân, danh bạ, mật khẩu hay khoá bí mật.
- **Đăng nhập** (người dùng chốt 15/11/2026: đăng nhập thật qua Supabase Auth, **cả app phải đăng nhập**): bật bằng
  `supabase/dang-nhap.sql` (người dùng tự chạy trong Supabase SQL Editor + tắt "Confirm email"). Chưa chạy thì trang chạy như cũ
  (`DN.cai=false`). Đã chạy: màn hình đăng nhập trước mọi thứ; lần đầu "Tạo tài khoản quản trị"; RLS chỉ cho thành viên
  (`thanh_vien`, không khoá) đọc `kiemke_docs`, `danh_ba`. Quyền (người dùng chốt 15/11/2026): `xem` **Tra cứu** (chỉ xem, trang
  ở chế độ chỉ xem, vẫn ghi lịch sử) · `moi` **Tạo tài sản mới** (thêm 17/11/2026: tài sản BBKK chỉ xem; tạo, sửa, thêm ảnh tài sản
  mới do chính mình tạo — máy chủ chặn) · `kiem` **Kiểm kê** (thêm ghi kết quả kiểm kê, phát sinh, thất lạc) · `admin` **Quản trị**
  (toàn quyền: danh bạ, đầu mối, thành viên, khoá dữ liệu; **bắt buộc xác thực 2 bước** — chưa bật thì phải bật ngay sau mật khẩu,
  máy chủ chỉ cho toàn quyền khi phiên đã qua bước 2). Người dùng khác chỉ cần mật khẩu. Máy chủ chặn ghi theo quyền
  (`duoc_ghi(col)`). Tên người kiểm (`ME`) lấy từ tài khoản.
- **Mật khẩu ban đầu** quản trị đặt cho thành viên (Thêm thành viên, Đặt lại mật khẩu) **được toàn chữ số, lặp lại ký tự** (người
  dùng chốt 17/11/2026; vẫn ≥ 12 ký tự, vẫn chặn mật khẩu phổ biến) và **lần đăng nhập đầu bắt buộc đổi** sang mật khẩu riêng theo đủ
  quy tắc (máy chủ chặn đọc / ghi tới khi đổi: `mk_ban_dau`, `con_mk_ban_dau()`). Chỉ thay đổi duy nhất chỗ mật khẩu ban đầu; mọi mật
  khẩu sau đó theo chính sách như cũ (BAO-MAT.md mục C.2).
- **Miễn mã 6 số** (người dùng chốt 17/11/2026, tạm cho tài khoản quản trị phụ; muốn tự đổi qua lại không cần nhờ trợ lý): ô chọn
  "Mã 6 số" (Bắt buộc / Miễn) cho từng tài khoản quản trị ở bảng Thành viên; được miễn thì chỉ cần mật khẩu, vẫn toàn quyền. Chỉ quản
  trị đã qua mã 6 số mới đổi được (máy chủ chặn), có lịch sử. KHÔNG ghi tên tài khoản được miễn vào repo (BAO-MAT.md mục C.5).

### 5. File Excel BBKK là nguồn duy nhất

- Không sửa tay `dist/` (sinh khi build, đã `.gitignore`). Không tự sửa file Excel trừ khi người dùng yêu cầu. (Máy soát: build
  và `npm test` không làm đổi file Excel trong `dữ liệu cập nhật/`.)
- Nhận diện tiêu đề (1 hoặc 2 dòng, ô gộp), dòng TỔNG CỘNG, dòng tên bị xuống dòng và cách tạo `key` nằm DUY NHẤT trong
  `web/excel-rules.js` (`globalThis.KIEMKE_EXCEL`), được cả `scripts/build.mjs`, `scripts/kiem-tra.mjs` (Node) và
  `web/export.js` (trình duyệt) dùng. Đừng chép logic này sang chỗ khác. (Máy soát: không file nào khác tự định nghĩa lại.)
- Tài sản có mặt ở nhiều sheet: build gộp theo `key`, sheet tên "Tổng hợp" được ưu tiên, ô trống lấy từ sheet khác.
  Export điền kết quả vào MỌI lần xuất hiện của tài sản.
- STT của tài sản là số ở cột STT của sheet "Tổng hợp" (đủ và không trùng; nếu thiếu / trùng thì build đánh số lại 1..N và cảnh báo).
- Cột ngày trong file BBKK là **"Ngày bắt đầu SD"**: trên trang gọi là "Ngày bắt đầu sử dụng" (người dùng chốt), không gọi
  "ngày ghi sổ". Dữ liệu vẫn là `ngay` / `r[4]`. (Máy soát: mã trang không có chữ "ngày ghi sổ".)

### 6. Xuất cho kế toán giữ nguyên file BBKK gốc

**File "Xuất cho kế toán" GIỮ NGUYÊN file BBKK gốc (người dùng chốt 16/11/2026):** mọi sheet, ô, công thức, định dạng, ô gộp, độ
rộng cột, chiều cao dòng, vùng lọc, thiết lập in — kể cả cột "Thực tế" có sẵn (để TRỐNG như gốc; số đếm được nằm trong Kết quả
kiểm kê). Mọi thay đổi chỉ gói trong **3 cột cuối** ở mỗi sheet danh sách (Kết quả kiểm kê · Vị trí thực tế · Ghi chú kiểm kê) +
**sheet riêng "Tài sản phát sinh"** ở cuối (giống 3 sheet lẻ: chưa rõ phòng ban, để riêng cho dễ xử lý; từ 17/11/2026 gộp cả tài
sản mới tạo trên app chưa vào sổ, cột "Nguồn": "Phát hiện khi kiểm kê" / "Tạo bởi …" — người dùng chọn). `web/export.js` KHÔNG mở
rồi ghi lại cả file bằng thư viện (ExcelJS làm mất độ rộng cột kiểu "D:E", đổi thiết lập in): chỉ đọc file gốc để biết dòng, rồi
chèn ô 3 cột mới thẳng vào XML của sheet. Giữ bằng: `npm test` bước 3 (so từng ô + từng byte, `scripts/so-sanh-excel.js`), thử
giao diện kịch bản `xuat-goc` (bấm đúng nút trên trang sau nhiều thao tác thật). Sửa phần xuất thì mở thử bằng Excel thật.

### 7. Kết quả kiểm lưu theo Mã TSCĐ

**Khoá lưu trên Supabase của `rows` và `xm` là `a.key` (= Mã TSCĐ), không phải STT** (cả `anh`). Ánh xạ qua `docId()` / `localKey()`.
Không đổi cách tạo `key` nếu không kèm bước chuyển dữ liệu cũ trên Supabase (xem skill `du-lieu-ket-qua-supabase`).
(Máy soát: khoá không trùng — `npm test` bước 2; `docId()` ra đúng Mã TSCĐ — thử giao diện `ket-qua`.)

### 8. Mã QR

- **Quy tắc mã QR (người dùng đặt):** mỗi mã QR là đường link `https://quan-ly-tai-san-fptudn.vercel.app/#ts-<a.key>` mở thẳng
  trang của đúng một tài sản trong phần Kiểm kê (không có kiểu "chỉ Mã TSCĐ"). Nội dung mã và cách đọc lại nằm DUY NHẤT trong
  `web/qr-rules.js` (`globalThis.KIEMKE_QR`), dùng chung cho trang và `npm test` (bước 4). Không đổi dạng link, không bỏ
  đường dẫn `#ts-`, không đổi cách tạo `key`: tem đã dán sẽ không còn khớp. Tài sản chưa có Mã TSCĐ thì chưa cấp mã QR.
  (Máy soát ở bước 7: địa chỉ web của tem chỉ nằm trong `web/qr-rules.js`.)
- Tem in mặc định chỉ có tiêu đề, Mã TSCĐ, tên (không in phòng, đơn vị vì có thể thay đổi).

### 9. Sổ mã QR, lệch 1 chữ

- **Sổ mã QR `dữ liệu cập nhật/so-ma-qr.json`** (`scripts/so-ma-qr.mjs`, build tự cập nhật trên máy, Vercel chỉ đọc): mọi Mã TSCĐ
  đã cấp mã QR; mã không bao giờ cấp lại cho tài sản khác (cùng mã mà ngày bắt đầu sử dụng và nguyên giá đều khác → cảnh báo, thông tin
  cũ vào `cu`); tài sản bị xoá khỏi file BBKK vẫn giữ (có ngày `xoa`), quét tem cũ mở trang "đã xoá khỏi BBKK". **Không xoá
  dòng nào trong sổ, không sửa tay**; commit cùng file Excel (`npm run day-len-web` commit cả thư mục). `npm test` bước 5
  soát sổ không mất mã nào so với bản trên GitHub.
- **Quy tắc lệch 1 chữ (người dùng đặt):** mã QR đi theo thông tin tài sản. Hai dòng lệch dù 1 chữ (tên, ngày bắt đầu sử dụng, nguyên
  giá) là 2 tài sản khác nhau, bắt buộc khác mã QR; tài sản số lượng lớn (cùng một dòng) dùng chung 1 mã QR. Cùng Mã TSCĐ mà
  lệch thông tin giữa các sheet → build báo ✗ và chặn in tem mã đó (`chan` trong `dist/data/so-ma-qr.js`), `npm test` ✗;
  khác chỉ ở khoảng trắng thì không tính. Thông tin một mã đổi so với lần trước → Sổ mã QR cảnh báo, cất thông tin cũ vào `cu`
  (vẫn cùng mã QR, tem đã dán vẫn dùng).

### 10. Kế toán đổi Mã TSCĐ

**Quy tắc đổi Mã TSCĐ (người dùng chốt 15/11/2026: "chung quy thì nó vẫn là nó"):** kế toán đổi Mã TSCĐ cho cùng một tài sản
thì vẫn là tài sản đó. Sổ mã QR nối mã cũ → mã mới (mã cũ có `sang {ma, luc, cach}`, mã mới có `maCu`; trang có
`KIEMKE_SO_QR.sang {cũ: mới}`, `maMoi()` / `maCuCua()`): tem mang mã cũ vẫn mở tài sản mã mới (1 mã QR, 2 Mã TSCĐ), in tem mới
thì có thêm mã QR mới (2 mã QR, cùng tài sản), lý lịch gộp lịch sử của mã cũ. Build tự nối khi mã mới giống hệt (tên, ngày bắt
đầu sử dụng, nguyên giá) đúng một mã đã rời BBKK; còn lại báo "nghi đổi mã" → hỏi người dùng, đúng thì khai báo trong
`dữ liệu cập nhật/doi-ma-tscd.json` `{"doi":[{"cu","moi","ghiChu"}]}`. Kết quả kiểm trên Supabase KHÔNG tự chuyển sang mã mới:
trang tài sản mã mới hiện kết quả của mã cũ (`ORPHAN`, chỉ đọc) và nút "Dùng kết quả này" (ghi qua `save()`).

### 11. Phòng, danh mục phòng bổ sung

**Danh mục phòng bổ sung `dữ liệu cập nhật/danh-muc-phong.json`** (người dùng gửi ảnh danh sách phòng Gamma 5 tầng, Alpha 13 tầng,
16/11/2026; `scripts/danh-muc-phong.mjs`, build đưa vào `KIEMKE_DATA.phong`, `npm test` soát tầng / trùng): chỉ để **THÊM phòng chưa
có** trên app (0 tài sản cho tới khi có tài sản được chuyển vào). Phòng đã có trên app **tuyệt đối không xoá, không đổi tên**;
danh mục không phải danh sách đầy đủ. Ghi chú phòng (vd. "Cybersecurity Lab") hiện ở trang phòng, thẻ phòng, Tổng hợp — cả phòng
đã có (người dùng chọn). Tên phòng mới dạng `<số> <Tòa>` (vd. "202 Gamma"). Lưới thẻ phòng xếp tầng dưới lên tầng trên, có nhãn "Tầng N".

### 12. Quy tắc "xong"

**Quy tắc "xong" (người dùng chốt 16/11/2026):** phòng / nhóm chỉ hiện "Xong" khi đủ hết hoặc 0/0 (`xong(c)`); còn thiếu, thừa,
chưa tìm thấy thì KHÔNG hiện xong (ghi rõ "N lệch", "N chưa thấy").

### 13. Đầu mối, danh bạ

- Đầu mối dùng chung cho các phần khác: hiện ở trang tài sản, trang sheet, Tài sản thất lạc, Lý lịch, Khấu hao — **nhưng KHÔNG
  đưa vào file "Xuất cho kế toán"** (người dùng dặn: chỉ liên kết hiển thị trên app).
- Đầu mối (Chung › Đầu mối, `S.dm`): chỉ tên, chức vụ, email công việc; số điện thoại để ở Danh bạ (bảng `danh_ba`, chỉ thành
  viên đã đăng nhập đọc được). Cả hai lưu trên Supabase qua app, **không bao giờ** ghi vào repo. `export.js` / `ketQuaKeToan`
  không được đọc `S.dm` hay danh bạ.

### 14. Ghi dữ liệu qua `save()`

- Ghi dữ liệu trên trang: mỗi tài liệu một lần ghi tại một thời điểm (hàng đợi `WR`). Không ghi từ hàm render.
- Mọi thay đổi `S` phải qua `save()` mới có lịch sử thao tác (cách viết: web/AGENTS.md); thao tác nào cũng phải có câu lịch sử.

### 15. Trước khi báo "xong"

1. `npm test` → "✓ Tất cả đều đạt" (bước 6 soát bảo mật: CSP, khoá bí mật / email thật trong repo, mã hoá, SQL; bước 7 soát quy tắc
   trong mã và bảng Quy tắc vàng).
2. Thay đổi giao diện: `npm run thu-giao-dien` → "✓ Giao diện: tất cả đều đạt" (thêm kịch bản vào
   `scripts/thu-giao-dien-kich-ban.js` cho chức năng mới); xem thử bằng `npm run dev` (skill `xem-thu-cuc-bo`).
   Lỗi nhỏ tự tìm thấy thì tự sửa (chỉ hỏi khi quan trọng); gợi ý thì nêu ra và chờ người dùng chọn, không tự làm.
3. Đã push: `npm run kiem-tra-web`.
4. Nói rõ cho người dùng điều gì đã làm, điều gì chưa kiểm tra được.
5. Có quy tắc mới người dùng chốt: thêm vào đúng mục ở đây (kèm ngày); quan trọng thì thêm 1 dòng vào bảng Quy tắc vàng, ghi rõ
   máy kiểm tra ở đâu (thêm bước kiểm tra nếu làm được).

### 16. Thông số quản lý chỉ Quản trị thấy

**Người dùng chốt 17/11/2026** (khi thêm "Dung lượng kho ảnh" ở Chung › Ảnh tài sản, dặn lưu thành quy tắc cho việc tương tự): trang
của quản trị hiện các **thông số để quản lý** — dung lượng đã dùng / còn trống, giới hạn của gói dịch vụ (Supabase miễn phí: 1 GB
tệp), ước tính còn chứa được bao nhiêu, cảnh báo sắp đầy…; tài khoản thường (Tra cứu, Kiểm kê) **không cần, không thấy**.
Làm đủ 2 lớp: (1) trang chỉ vẽ khi `DN.laQuanTri()`; (2) số liệu lấy qua hàm máy chủ chỉ trả cho `la_quan_tri()` (người khác nhận
`null`), chỉ trả con số (không trả tên tệp, đường dẫn, dữ liệu cá nhân). Ghi rõ trên khung "Thông số quản lý — chỉ tài khoản Quản trị
thấy". Thêm thông số mới thì thêm bước thử: quyền thường không thấy, quản trị thấy và số khớp (vd. thử giao diện `anh`).

### 17. Lịch sử là căn cứ giám sát

**Người dùng chốt 18/11/2026** ("phần lịch sử là một trong những phần quan trọng của app… giám sát hành động của các tài khoản khác";
tham khảo Google Workspace — Audit and investigation, reporting rules — và Microsoft 365 — alert policy "xoá số lượng tệp bất thường"):
- **Ai xem**: quản trị xem lịch sử của mọi tài khoản; người khác chỉ xem của chính mình (máy chủ chặn: `xem_lich_su`). **Lý lịch từng tài
  sản** vẫn cho mọi thành viên thấy ai đã làm gì trên tài sản đó (hàm `ly_lich_tai_san`, bỏ thiết bị, IP, tên đăng nhập).
- **Mỗi dòng đủ chi tiết**: họ tên, tên đăng nhập, **chức danh / nhóm** (dùng chung ô "Chức danh / nhóm" ở bảng Thành viên — cũng là tag
  "Tạo bởi" của tài sản mới), quyền, thiết bị (hệ điều hành · trình duyệt), IP, giờ máy chủ; loại hành động (tạo, sửa, xoá, xuất / tải,
  đăng nhập, quản trị tài khoản). **Máy chủ đóng dấu** người làm (trigger `dong_dau_lich_su`) nên không ai ghi giả tên người khác; mỗi
  người chỉ sửa được dòng của mình (gộp lần gõ liên tiếp); **không ai xoá** lịch sử, kể cả quản trị.
- **Quản trị** có 3 thẻ: Thao tác (lọc theo tài khoản, chức danh, quyền, hành động, loại dữ liệu, thời gian, chỉ dòng có cảnh báo; Tải
  Excel đủ cột) · Theo tài khoản (7 ngày: số thao tác, mục bị xoá, cảnh báo, hoạt động gần nhất, thiết bị, IP) · Cảnh báo.
- **Cảnh báo** (người dùng bật cả 4 nhóm; chỉ quản trị thấy — quy tắc 16; **không chặn** thao tác của ai; không tính thao tác của chính
  người xem; xét 7 ngày): xoá ≥ 5 mục hoặc ≥ 3 lần xoá cách nhau ≤ 10 phút · một lần đổi ≥ 30 mục · sửa kết quả kiểm người khác đã ghi ·
  đổi quyền, khoá / mở khoá, đặt lại mật khẩu, miễn mã 6 số, sao chép khoá dữ liệu, thêm thành viên, xoá danh bạ · ≥ 5 lần xuất / tải
  trong 60 phút · thao tác 22:00–6:00 · thiết bị chưa từng dùng (bảng `thiet_bi`). Báo bằng **thanh đầu trang + số đỏ ở Lịch sử**; "Đã
  xem" lưu trên máy chủ (col `cb`, chỉ quản trị). Ngưỡng mặc định `GS_MAC_DINH` (web/giam-sat.js); **từ 27/11/2026 quản trị chỉnh trên trang**
  (người dùng chọn): thẻ Cảnh báo › "Chỉnh ngưỡng cảnh báo" — lưu chung `cb/nguong` (chỉ quản trị đọc / ghi), kiểm tra giới hạn từng ô, có
  "Trả về mặc định"; mỗi lần đổi ghi lịch sử "Đổi ngưỡng cảnh báo giám sát" (trước → sau) và tính là thao tác nhạy cảm (quản trị khác nhận cảnh
  báo). Giờ lạ hiểu được cả khung qua đêm (22 → 6) lẫn trong ngày. Giữ bằng thử giao diện `giam-sat`. Đổi ngưỡng MẶC ĐỊNH vẫn là quyết định của người dùng.
- Thao tác mới phải có câu lịch sử (quy tắc 14); tải dữ liệu ra file / ảnh cũng ghi lịch sử (loại "xuất").

### Quyết định khác của người dùng (giao diện, chức năng)

- **Bảng tổng quan:** cả 5 ô số liệu đều có nút "Xem →" (người dùng chọn 16/11/2026): Tổng số dòng → `#tong-hop`; Đã kiểm →
  `#ket-qua`; Lệch số lượng → `#ket-qua-lech`; Chưa tìm thấy → `#xac-minh`; Chưa có vị trí → trang phòng "Chưa có vị trí".
- **`#tong-hop` Tổng hợp toàn bộ tài sản** (ô "Tổng số dòng tài sản", người dùng đặt 16/11/2026): bảng gọn chỉ để lướt (bấm dòng
  mở trang tài sản), có **Tải Excel**; 5 nhóm từ trên xuống: Đã kiểm đủ → Lệch số lượng → Chưa tìm thấy → Chưa có vị trí → Chưa kiểm
  (sổ đã ghi phòng) — mỗi tài sản đúng 1 nhóm. Quy luật người dùng đặt: gom cùng tính chất, càng gom càng tốt để dễ lướt bằng mắt:
  Tòa → Phòng (tầng dưới lên tầng trên, số phòng nhỏ đến lớn) → Bộ môn → cùng loại đồ liền nhau (xếp tên bỏ số lượng ở đầu).
- **Đổi phòng ban như đổi số phòng** (người dùng yêu cầu 16/11/2026): ô "Phòng ban" trên dòng tài sản; Phòng Hành chính đang gộp
  tài sản chưa phân bổ về các phòng ban (giống 3 sheet lẻ bên vị trí). Tài sản đi theo nhánh Kiểm theo phòng ban của phòng ban
  mới; trang sheet gốc có mục "Đã chuyển sang phòng ban khác"; file kế toán ghi "Phân bổ về: …" ở Ghi chú kiểm kê (người dùng chọn).
- **Tài sản thất lạc `#xac-minh`** (người dùng yêu cầu 20/11/2026: "khi tìm thấy thì bấm vào là tự động về phòng ban / vị trí"; trước đây
  "Đã tìm thấy" luôn tính đủ, sổ 2 mà mới thấy 1 thì phải tra lại mã và sửa số tay): mỗi thẻ có nút **"Đã tìm thấy…"** — chọn **tổng số
  đã tìm thấy** (mặc định = sổ sách), **phòng** (mặc định phòng theo sổ / phòng được chỉ) và **phòng ban** nơi tìm thấy → **Ghi nhận**: tài
  sản tự về phòng, phòng ban đó; chọn "Đã tìm thấy" ở ô Kết quả cũng mở khung này (không tự ghi đủ). Người dùng chọn:
  - **Thấy một phần → xong luôn, tính Thiếu** (sang "Đã có kết quả", không theo dõi tiếp phần thiếu ở trang này).
  - **Tài sản đếm thiếu khi kiểm trong phòng cũng tự vào** trang này (chờ phản hồi) để hỏi phần còn thiếu: ô "Kết quả phần còn thiếu"
    (mất / hỏng / điều chuyển / chỉ vị trí khác) giữ nguyên số đã đếm; file kế toán ghi "Phần thiếu: …" ở cột Ghi chú kiểm kê.
  Ô "Chưa tìm thấy" ở Bảng tổng quan chỉ đếm tài sản chưa tìm thấy chờ xác minh; số đỏ ở menu đếm cả tài sản đếm thiếu. Giữ bằng thử giao
  diện `that-lac`.
- **Biên bản kiểm kê theo đơn vị (PDF)** (người dùng chọn 27/11/2026: "Mẫu gọn do tôi soạn, tải PDF"): trang sheet › khung "Kết thúc buổi kiểm
  kê" › **Tải biên bản (PDF)** (`web/bien-ban.js`): A4 dọc — Phân hiệu Trường ĐH FPT tại Đà Nẵng / Phòng Hành chính · quốc hiệu, ngày (ngày kiểm
  hoặc hôm nay) → BIÊN BẢN KIỂM KÊ TÀI SẢN, đơn vị → I. Thành phần (đại diện đơn vị, cán bộ có mặt, kế toán — lấy từ "Thành phần buổi kiểm kê";
  cán bộ kiểm kê = người đã ghi kết quả) → II. Kết quả (bảng tổng hợp số dòng, số cái theo sổ) → III. Tài sản chênh lệch (thiếu, thừa, chưa
  tìm thấy: sổ sách, thực tế, vị trí thực tế, ghi chú như file kế toán) → IV. Tài sản phát sinh → V. Ý kiến của đơn vị (dòng chấm) → chữ ký 3
  bên (Đại diện đơn vị · Kế toán · Đại diện Phòng Hành chính). Ô chưa nhập để dòng chấm viết tay. Không có đầu mối, danh bạ (quy tắc 13). Tải
  về ghi lịch sử loại "xuất". Giữ bằng thử giao diện `that-lac` (đọc lại chữ trong PDF).
- **Gửi danh sách thất lạc cho đầu mối** (người dùng chọn 27/11/2026: "Sao chép nội dung thư" + "Tải Excel"): trang Tài sản thất lạc có khung
  **"Gửi danh sách cho đầu mối"** — mỗi phòng ban có tài sản chờ phản hồi một dòng (đầu mối, email) và nút **Soạn thư** (xem trước; sao chép email,
  tiêu đề, nội dung thư liệt kê mã, tên, số lượng, đã thấy bao nhiêu, vị trí theo sổ) + nút **Tải Excel** (mỗi phòng ban một sheet: đơn vị, đầu
  mối ở đầu sheet, cột "Phản hồi của đơn vị" để điền). Đầu mối chỉ ở đây, không vào file cho kế toán (quy tắc 13), không lấy số điện thoại Danh bạ.
  Sao chép thư, tải Excel ghi lịch sử loại "xuất". Giữ bằng thử giao diện `that-lac`.
- **Một tài sản ở nhiều phòng** (người dùng đồng ý gợi ý 20/11/2026, vd. dòng sổ "3 ghế": 2 ở 101 Alpha, 1 ở 205 Gamma). Người dùng chọn:
  - **Nhập được ở cả khi kiểm trong phòng**: khung "Đã tìm thấy…" (Tài sản thất lạc) có "Thêm phòng" (mỗi phòng một số lượng); trang phòng ›
    tìm tài sản phòng khác (số lượng > 1) có "Cả … ở đây" (kéo cả dòng như cũ) và **"Một phần ở đây…"** (chỉ ghi số thấy ở phòng này); quét
    liên tục có "Chỉ một phần ở đây" / "Ghi một phần ở đây"; trang tài sản có mục **"Phân bổ theo phòng"** để xem / sửa.
  - **Phòng chính tính, phòng kia ghi kèm**: tài sản thuộc **phòng chính** (phòng nhiều cái nhất lúc ghi phân bổ) — danh sách, tiến độ,
    "Xong", Tổng hợp tính ở đó như cũ, số liệu tổng không cộng trùng; trang các phòng còn lại có mục "Một phần tài sản dòng khác ở phòng này".
  Ô "Thực tế" trên dòng tài sản là số ở phòng chính (tổng = phòng chính + phần ở phòng khác); phòng chính chưa kiểm thì phần ở phòng khác
  chờ (bấm Đủ ở phòng chính = phần còn lại ở đó; Không thấy = chỉ tính phần đã thấy ở phòng khác). File kế toán, cột Vị trí thực tế:
  "101 Alpha (2); 205 Gamma (1)". Giữ bằng thử giao diện `nhieu-phong`.
- **"Đủ tất cả" nhanh trên thẻ** (người dùng yêu cầu 27/11/2026: "khi có người hỗ trợ và báo là đã đủ thì chỉ việc chọn nhanh thay vì chọn
  từng cái"): nút **"Đủ tất cả còn lại (N)"** ngay trên thẻ đơn vị (Kiểm theo phòng ban) và **"Đủ tất cả (N)"** ở đáy thẻ phòng (Kiểm theo số
  phòng; đang lọc một đơn vị thì chỉ tài sản của đơn vị đó). Chỉ đánh dấu tài sản **chưa kiểm** (giữ nguyên món đã ghi đủ / thiếu / không thấy),
  bỏ qua công trình, dịch vụ (xác nhận hồ sơ). Người dùng chọn:
  - **Hộp xác nhận + ô "Người báo đủ"** (không bắt buộc): nói rõ số món, số món giữ nguyên / bỏ qua, có danh sách để xem lại; người báo đủ ghi
    vào lịch sử (1 dòng gộp, nhãn "Đủ nhanh"), **không** vào file cho kế toán; có Hoàn tác.
  - **Bỏ qua tài sản chưa có vị trí** (chưa ghi phòng, 3 sheet lẻ): phải kiểm từng cái rồi ghi phòng — 3 sheet lẻ và nhóm "Chưa có vị trí" không có nút.
  - **Trong trang phòng / sheet** (người dùng chọn 27/11/2026, thay nút bấm 2 lần cũ): nút **"Đủ cả nhóm (N)"** ở đầu mỗi nhóm (vd. 108 Gamma:
    nhóm Phòng Hành chính, nhóm FSC3) + nút chung **"Đủ tất cả còn lại"** (theo bộ lọc, ô tìm đang chọn); cùng hộp xác nhận, cùng quy tắc (bỏ qua
    món chưa có vị trí — nhóm "Chưa có vị trí" không có nút). **Điện thoại: nút nhóm nằm cuối mỗi nhóm** ("Đủ cả nhóm <tên> (N)", dưới món
    cuối) — người dùng chọn khi gặp xung đột: nút ở đầu nhóm đẩy tài sản đầu tiên xuống dưới màn hình đầu; máy tính giữ ở đầu nhóm.
  - **"Bỏ đủ nhanh" luôn sẵn** (người dùng chọn: như nút Đủ ↔ Kiểm lại, thay cho Hoàn tác chỉ hiện vài giây): sau khi đánh dấu, chỗ nút có
    **"↺ Bỏ đủ nhanh (N)"** (thẻ đơn vị, thẻ phòng, đầu nhóm, thanh trên cùng), bấm lúc nào cũng được, kể cả sau khi tải lại trang: trả về chưa
    kiểm **đúng các món đánh dấu nhanh mà chưa ai sửa tay** (tình trạng, phòng do đánh dấu nhanh điền cũng bỏ); món kiểm từng cái không bị đụng.
  Tài khoản chỉ xem không có nút. Đánh dấu ≥ 30 món một lần thì quản trị nhận cảnh báo "đổi nhiều mục" (quy tắc 17, không chặn). Giữ bằng thử
  giao diện `du-nhanh`.
- **Lưu chắc khi mạng chập chờn** (người dùng chọn 27/11/2026 khi soát lại code: trước đây mất mạng lâu thì thay đổi chỉ báo lỗi rồi bị bỏ):
  mọi thay đổi gửi lên dữ liệu chung (và dòng lịch sử) được **giữ trên máy** tới khi máy chủ nhận — mất mạng, đóng / tải lại trang không mất;
  có mạng lại thì **tự gửi**, không phải làm lại. Đang chờ thì báo "N thay đổi chưa lưu · chờ có mạng" + thanh đầu trang (nút "Thử gửi lại ngay").
  Người dùng chọn **"Giữ bản của người kia, báo rõ"**: trước khi gửi bù, app đọc lại bản trên máy chủ; trong lúc mất mạng đã có người khác sửa
  cùng tài sản (cả kết quả, thất lạc, ảnh tính là một mục) thì KHÔNG ghi đè, nhận bản của người kia và báo "N thay đổi của bạn không được gửi…"
  kèm danh sách (link mở tài sản, bạn đã ghi gì, bản đang giữ của ai) tới khi bấm "Đã xem"; lịch sử thêm 1 dòng "Không gửi … thay đổi".
  Máy chủ từ chối hẳn (không có quyền…) thì báo "Lỗi lưu" như cũ, không giữ để gửi mãi. Giữ riêng từng tài khoản trên máy dùng chung.
  Ảnh (tệp lớn) không giữ được khi mất mạng — tải ảnh lên khi có mạng. Giữ bằng thử giao diện `mat-mang`.
- **Biểu đồ tiến độ ở Bảng tổng quan** (người dùng nâng cấp 21/11/2026, chọn đủ 8 ý; mã trong `web/bieu-do.js`):
  - Thanh công cụ: **thước đo** Số dòng / Số cái (theo sổ) / Nguyên giá; ô lọc Tòa, Tầng, Đơn vị (dùng được bằng bàn phím), Bỏ lọc, link mở
    trang tòa / sheet; **Tải Excel số liệu** (1 file nhiều sheet: tòa, tầng, đơn vị, ngày, tình trạng, trạng thái sử dụng, người kiểm) — có lịch sử "xuất".
  - **Lọc chéo, tòa → tầng**: bấm thanh tòa → hiện từng tầng của tòa đó và biểu đồ đơn vị chỉ tính tài sản ở tòa đó; bấm thanh đơn vị → biểu
    đồ tòa / tầng chỉ tính tài sản của đơn vị đó (bấm thanh không còn nhảy sang trang khác — mở trang bằng link ở dòng "Đang lọc").
  - Theo đơn vị: ghi % đã kiểm cuối mỗi thanh, xếp theo thứ tự sheet / % thấp → cao / cao → thấp, "Ẩn đơn vị đã xong" (quy tắc 12).
  - Biểu đồ mới: **Tiến độ theo ngày** (cột: kiểm trong ngày, đường: % cộng dồn; trung bình mỗi ngày có kiểm, dự kiến ngày xong tính thứ Hai –
    thứ Sáu; ngày theo lần ghi kết quả gần nhất của mỗi tài sản) · **Tình trạng & trạng thái sử dụng** (bấm thanh → trang Kết quả lọc đúng tình
    trạng đó, gồm cả tài sản chưa kiểm, giữ bộ lọc tòa / đơn vị) · **Theo người kiểm** (chỉ Quản trị thấy — quy tắc 16; theo người ghi gần nhất).
  - Mỗi biểu đồ có nút **Tải ảnh (PNG)** (kèm tiêu đề, thước đo, bộ lọc, chú thích) — có lịch sử "xuất". Phần "Chưa kiểm" có viền cho thấy rõ.
  Giữ bằng thử giao diện `bieu-do`.
- **Sắp xếp nhanh cạnh ô tìm** (người dùng yêu cầu 20/11/2026, "ở tất cả các trang"; chỗ xung đột người dùng tự quyết): ô **Sắp xếp** cạnh
  mọi ô tìm tài sản — Mặc định (thứ tự riêng của trang) · Tên A → Z · Tên Z → A · STT tăng dần · STT giảm dần. Trang đã có ô xếp riêng (Nhập
  sổ, In tem "Thứ tự tem", Ảnh tài sản "Xếp theo") thì gộp thêm lựa chọn vào ô đó, giữ mặc định cũ. Người dùng chọn:
  - **Gõ đúng STT thì tài sản đó vẫn đứng đầu** dù chọn Z → A / STT giảm dần (giữ quy tắc tìm theo STT bên dưới).
  - **Tổng hợp: chỉ xếp trong từng phòng · bộ môn** — giữ 5 nhóm, tòa → tầng → phòng → bộ môn; "Mặc định" = cùng loại đồ liền nhau; file
    Tải Excel theo đúng thứ tự trên trang.
  - **Kiểm theo số phòng: giữ lưới tòa → tầng**, không thêm ô Sắp xếp (phòng không có STT).
  - **Lịch sử thao tác: chỉ Mới nhất / Cũ nhất trước** (lịch sử tải dần từ máy chủ, A → Z chỉ đúng phần đã tải; nút "Xem thao tác cũ hơn"
    lên đầu khi xếp cũ nhất trước).
  Trợ lý tự chọn theo cùng tinh thần (báo người dùng): trang gom nhóm thì xếp trong từng nhóm (trang sheet / phòng / kết quả khi bật "Nhóm";
  Danh bạ trong từng đơn vị; Ảnh tài sản › "Chưa có ảnh" giữ gom theo phòng để đi chụp lần lượt); nơi không có STT thì thay bằng thứ tự tự
  nhiên (Tài sản mới: mới tạo / cũ nhất trước; Danh bạ: chỉ tên A → Z / Z → A; Kiểm theo phòng ban: thứ tự sheet trong file / tên đơn vị).
  Dòng không có STT xuống cuối. Lựa chọn nhớ theo trang tới khi tải lại trang. **Điện thoại: ô Sắp xếp cùng dòng với ô tìm** (người dùng
  chọn khi gặp xung đột: dòng riêng đẩy tài sản đầu tiên ở trang phòng xuống dưới màn hình đầu). Giữ bằng thử giao diện `sap-xep`,
  `nang-cap-dt` (+ `anh`, `tai-san-moi`, `dang-nhap` cho trang cần đăng nhập).
- **Rà gọn giao diện** (người dùng chọn cả 7 gợi ý 28/11/2026, dặn "làm mà không giảm đi tính năng, ngược lại còn tiện lợi và gọn gàng hơn";
  căn cứ: ui-ux-pro-max — mỗi màn một nút chính, ưu tiên nội dung chính trên điện thoại, mở dần phần phụ):
  - **Bảng tổng quan**: bỏ khối 6 ảnh "Bắt đầu kiểm kê" (trùng menu, 2 nút chính, nút "Xem →"); số liệu của khối đó (phòng xong, sheet hoàn tất /
    đang kiểm / chưa kiểm, món thất lạc chờ xác minh) hiện dưới 2 nút chính; ảnh lớn đầu trang thấp lại; "Tiến độ theo tòa nhà" ngay sau Số liệu.
  - **Trang chủ**: 4 thẻ gọn kèm số liệu sống (% đã kiểm, thất lạc chờ xác minh · tài sản có mã QR, mã bị chặn in · thao tác hôm nay, cảnh báo
    chưa xem (quản trị) · sheet có đầu mối, tài sản có ảnh, tài sản mới chờ vào sổ), bấm cả thẻ để vào.
  - **Banner các trang con** (máy tính giống điện thoại): một dải thấp có tiêu đề, phần giới thiệu sau nút "Giới thiệu".
  - **Dòng tài sản**: món ĐÃ KIỂM thu gọn còn 1 dòng tóm tắt (phòng · tình trạng · số thấy) + nút **Sửa** (mở lại đủ ô) / **Thu gọn**; món chưa kiểm,
    món vừa bấm trên trang (Đủ, Không thấy, −/+) và trang một tài sản luôn đủ ô. Ô **Phòng ban** chuyển vào "Chi tiết, phòng ban, ghi chú" (ít khi
    đổi; dòng vẫn có nhãn "Từ …" khi đã đổi). Điện thoại: một món đã kiểm từ ~400px còn ~220px.
  - **Kiểm theo phòng ban**: bấm bất kỳ đâu trên thẻ để mở sheet (bỏ 21 nút cam "Kiểm theo sheet"); "Xem các phòng" thành link, "Đủ tất cả" giữ nguyên.
  - **Tài sản thất lạc**: hướng dẫn 4 bước và khung "Gửi danh sách cho đầu mối" thu gọn sẵn (mở thì nhớ tới khi rời trang); phòng ban chưa có
    đầu mối báo một lần ở đầu khung thay vì lặp từng dòng.
  - **Trang phòng trên điện thoại**: "In tem mã QR" và "Đơn vị có tài sản ở đây" gom vào một dòng "Thêm" thu gọn → tài sản đầu tiên lên màn hình đầu.
  Giữ bằng thử giao diện `nang-cap-pc`, `nang-cap-dt`, `dau-trang`, `phong-ban` (+ `tro-nang`, `tro-nang-dt`).
- **Tìm theo STT** (người dùng yêu cầu 16/11/2026) ở mọi ô tìm tài sản: "142" → tài sản STT 142 đứng đầu; "STT 142" / "#142" → chỉ
  đúng STT đó; ô tìm nhanh ở Bảng tổng quan gõ STT + Enter mở thẳng tài sản.
- **Nâng cấp giao diện** (người dùng chọn cả 4, 17/11/2026): chữ nhỏ nhất 13px; điện thoại: nút / ô bấm cao ≥ 44px, việc kiểm lên
  trước (nút Đủ / Không thấy ngay dưới tên tài sản, banner và khung phụ thu gọn, trang một tài sản: tên → phần kiểm → thông tin →
  mã QR nhỏ; máy tính giữ bố cục cũ); thanh tiến độ dính ở trang phòng / phòng ban. Trang luôn đạt chuẩn trợ năng WCAG 2.2 AA
  (thử giao diện `tro-nang`, `tro-nang-dt`). Chi tiết: web/AGENTS.md.
- **Nút ⋯ trên mỗi dòng tài sản** (người dùng thêm 15/11/2026, mã trong `web/anh.js`): hộp mở rộng có mã QR của tài sản (In tem,
  Mở trang tài sản) và **ảnh tài sản** (tối đa 5 ảnh mỗi tài sản, thu nhỏ 1600px trước khi tải lên + ảnh nhỏ 400px), xem ảnh toàn
  màn hình kiểu Messenger (nền mờ, đếm ảnh, tải về / chia sẻ / đóng, mũi tên, dải ảnh nhỏ, vuốt, phím mũi tên). Ảnh ở kho riêng tư
  Supabase Storage `anh-tai-san` (tạo trong `supabase/dang-nhap.sql`): chỉ thành viên xem (đường dẫn có hạn 1 giờ), quyền Kiểm kê /
  Quản trị tải lên, xoá. Chưa bật đăng nhập thì chưa dùng được ảnh (hộp vẫn có mã QR).
- **Chung › Ảnh tài sản `#anh-tai-san`** (người dùng yêu cầu 17/11/2026: giữ ảnh trong nút ⋯ và thêm mục thứ 5 của phần Chung, sau
  Khấu hao, Đầu mối, Danh bạ, Quản lý — "chỗ quản lý toàn bộ ảnh tài sản"): số liệu (tài sản có ảnh, tổng số ảnh, chưa có ảnh — không
  tính công trình, xây lắp, phần mềm), lọc theo sheet, **Có ảnh** (ảnh mới nhất trước hoặc gom theo phòng) / **Chưa có ảnh** (xếp theo
  phòng để đi chụp lần lượt), tìm theo STT / mã / tên / phòng. Thêm, xoá ảnh mở **đúng hộp ⋯** (không viết đường tải lên thứ hai) nên
  quyền, tối đa 5 ảnh, thu nhỏ ảnh, lịch sử giống hệt. Giữ bằng thử giao diện `anh`, `chung`. Quản trị thấy thêm khung **Dung lượng kho
  ảnh** (đã dùng / 1 GB, còn trống ≈ bao nhiêu ảnh, số ảnh / tệp, trung bình mỗi ảnh, giới hạn, cảnh báo ≥ 80%; hàm máy chủ
  `dung_luong_anh()`) — quy tắc 16.
- **Ảnh đầu tiên trên trang một tài sản** (người dùng chọn 27/11/2026): ảnh đầu tiên (bản ảnh nhỏ) hiện cạnh tên tài sản, ghi số ảnh, bấm để
  xem mọi ảnh toàn màn hình; chưa có ảnh thì người tải được ảnh thấy ô "Chưa có ảnh · Thêm ảnh" (mở đúng hộp ⋯), người chỉ xem không thấy gì.
  Điện thoại: ảnh nhỏ 76px cạnh tên (không đẩy nút Đủ / Không thấy xuống). Giữ bằng thử giao diện `anh`.
- **Mục đích của kho ảnh** (người dùng nói rõ 17/11/2026, dùng làm căn cứ cho mọi thay đổi phần ảnh): mã tài sản khô khan, ít ai biết
  hình dáng, màu sắc của toàn bộ tài sản; bộ phận mua sắm, kế toán chỉ lo phần việc của họ, không dùng mã cho kiểm kê. Ảnh là **căn cứ
  nhận diện tài sản** cho người quản lý tài sản. Từ nay **cán bộ mua sắm khi mua sẽ tự tải ảnh kèm mã**, người quản lý tài sản lấy
  thông tin từ chính ảnh đó → ưu tiên: ảnh đủ rõ để nhận ra (hình dáng, màu sắc, tem), tải lên dễ cho người không rành máy tính.
- **Kho ảnh sắp đầy** (người dùng dặn 17/11/2026): từ **80%** app tự báo quản trị ở đầu mọi trang (`khoAnhBao()`, "Để sau" ẩn trong
  phiên, tăng thêm 1% thì báo lại) và trang Ảnh tài sản hiện **phương án KHÔNG TỐN KINH PHÍ** theo thứ tự: bớt ảnh thừa (giữ 1–2 ảnh
  rõ nhất mỗi tài sản) → tải lưu trữ về máy / Drive rồi xoá ảnh tài sản đã thanh lý, bàn giao → thu nhỏ ảnh mới (1280 điểm ảnh) →
  chuyển kho sang Cloudflare R2 (miễn phí 10 GB). Không đề xuất gói trả phí trừ khi người dùng hỏi. Giữ bằng thử giao diện `anh`.
- **Chung › Tài sản mới `#tai-san-moi`** (người dùng chốt 17/11/2026; mã trong `web/tai-san-moi.js`): tài sản vừa mua, chưa có trong
  file BBKK, do cán bộ mua sắm (sau này cả cán bộ khác, giảng viên) tạo trên app **kèm ảnh**. Người dùng chọn:
  - **Quyền mới "Tạo tài sản mới"** (`moi`): xem mọi thứ; tạo tài sản mới, sửa / xoá / thêm ảnh **chỉ tài sản do chính mình tạo**;
    **không đụng tài sản trong file BBKK** (trang ở chế độ chỉ xem với tài sản trong sổ; máy chủ chặn). Có lịch sử để kiểm tra thao tác.
  - **Tag "Tạo bởi" theo tài khoản**: quản trị đặt nhóm cho từng tài khoản ở bảng Thành viên (Cán bộ mua sắm, Giảng viên, Cán bộ khác…
    gõ thêm tuỳ ý); máy chủ tự gắn tag khi tạo, người tạo không sửa được; quản trị sửa được tag từng tài sản.
  - **Tự nối khi trùng Mã TSCĐ**: điền Mã TSCĐ (nếu đã có); khi file BBKK có mã đó → "Đã vào sổ", ảnh tự hiện ở tài sản trong sổ (hộp ⋯,
    Ảnh tài sản), thôi xuất ở sheet phát sinh; chưa có mã thì quản trị nối tay.
  - **Xuất cho kế toán**: tài sản mới chưa vào sổ **gộp chung sheet "Tài sản phát sinh"**, cột "Nguồn" (quy tắc 6; file BBKK gốc giữ
    nguyên). Lịch sử › Nhập sổ có nguồn "Tài sản mới (tạo trên app)".
  Giữ bằng: thử giao diện `tai-san-moi`; `npm test` bước 3 (sheet phát sinh 13 cột), bước 6 (quyền, trigger, ảnh trong `dang-nhap.sql`).
