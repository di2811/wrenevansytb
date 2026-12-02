# WREN STATS — BẢN CÔNG KHAI (Netlify)

Bản này để **mọi người xem view YouTube mà không nhập API Key**. Dữ liệu lấy qua Netlify Function phía máy chủ và cache trong Netlify Blobs; lịch lấy mới mỗi 30 phút. Spotify vẫn dùng dữ liệu theo nguồn và không tự đồng bộ stream.

## TRIỂN KHAI

**Quan trọng: không chỉ kéo thả HTML vào Netlify Drop.** Để Netlify triển khai Functions và cài dependency, cách khuyến nghị là upload thư mục này lên GitHub rồi vào Netlify → Add new project → Import an existing project → GitHub → chọn repo → Deploy. Publish directory: `.`; build command có thể để trống; Netlify tự chạy npm install.

1. Tạo repository GitHub, tải **toàn bộ các file** trong thư mục này, giữ đúng `netlify/functions`, `package.json`, `netlify.toml`, `index.html`, `spotify.html`.
2. Trên Netlify, chọn site **wrenevansytb** → Project configuration → Build & deploy → Link repository (hoặc import repo và chuyển tên miền sang site mới nếu cần). Không tạo site mới rồi coi như site cũ tự cập nhật.
3. Ở Netlify → Project configuration → Environment variables → Add variable:
   - Key: `YOUTUBE_API_KEY`
   - Value: API Key của YouTube Data API v3
   - Cho phép Functions đọc biến (nếu có chọn scope).
4. Trong Google Cloud Console, **API restrictions = YouTube Data API v3**. Với API Key chạy ở server, không chọn loại HTTP referrer (Website restrictions), vì máy chủ Netlify không gửi referrer như trình duyệt. Nếu key cũ đã bị khóa theo HTTP referrer, tạo key mới riêng cho server, hạn chế chỉ API này, thêm quota/budget alert. Không bao giờ đưa key vào git hoặc HTML.
5. Deploy / Trigger deploy. Mở `https://wrenevansytb.netlify.app/.netlify/functions/youtube-stats` để xem JSON (không có API key trong output).
6. Mở trang chính ở tab ẩn danh. View sẽ hiện sau lần đọc đầu tiên thành công; lịch chạy 30 phút giữ dữ liệu mới.

## CẬP NHẬT MV

Thêm video ID vào `netlify/functions/shared.mjs` ở mảng `VIDEOS`, đồng thời thêm vào mảng `defaults` trong `index.html`, rồi deploy lại. Có thể chỉ cần nhập video mới trong trình duyệt để xem danh sách cục bộ, nhưng video đó không nằm trong nguồn đồng bộ công khai.

## LƯU Ý

- Trang chưa tự xuất bản: bạn phải deploy lên tài khoản Netlify đang quản lý `wrenevansytb.netlify.app`.
- Không dùng số liệu chưa đồng bộ như dữ liệu thật. Thống kê chỉ cộng video được cấu hình, không phải toàn bộ kênh.
- Nếu Netlify quota miễn phí bị vượt, việc đồng bộ có thể bị tạm giới hạn hoặc cần nâng cấp; kiểm tra trong dashboard Netlify.
- Các ghi chú và dữ liệu Spotify trong giao diện YouTube vẫn được lưu **theo từng trình duyệt**, không đồng bộ cộng đồng. Trang Spotify riêng dùng dataset được đóng gói trong trang.
