# WREN STATS — fan-made music dashboard

Trang dashboard tĩnh, responsive, tiếng Việt, theo dõi video YouTube của Wren Evans và số stream Spotify nhập thủ công.

## Chạy thử

Mở `index.html` trực tiếp bằng Chrome/Edge hoặc mở terminal trong thư mục này và chạy:

```bash
python3 -m http.server 8080
```

Sau đó mở http://localhost:8080

## Triển khai link công khai

Kéo thả thư mục chứa `index.html` vào https://app.netlify.com/drop (Netlify Drop), hoặc tạo repo và bật GitHub Pages. Cả hai đều tạo URL công khai thuộc tài khoản của bạn.

## Cập nhật lượt xem YouTube

1. Tạo API key tại https://console.cloud.google.com/ và bật **YouTube Data API v3**.
2. Trong giao diện, chọn **API Key**, dán key và lưu.
3. Chọn **Cập nhật lượt xem**.
4. Nên giới hạn API key theo HTTP referrer và YouTube Data API v3 khi triển khai công khai. Dùng quota hợp lý. API key lưu localStorage trong thiết bị; không phải phương pháp bảo mật mạnh cho ứng dụng nhiều người dùng. Đối với website công khai nhiều người dùng, nên dùng backend/proxy với key lưu server-side và cache.

## Spotify

Spotify Web API không trả tổng stream từng bài. Không có số tự động; phần Spotify là số người sử dụng tự nhập, không được hiểu là xác minh chính thức bởi website này.

## Nguồn video seed

- TỪNG QUEN: https://www.youtube.com/watch?v=zepHPnUDROE
- CỨU LẤY ÂM NHẠC: https://www.youtube.com/watch?v=3K6PRfAp6O4
- THÍCH EM HƠI NHIỀU: https://www.youtube.com/watch?v=faSVTByG0LQ

Các video khác có thể thêm bằng URL/ID. Thống kê tổng ở dashboard chỉ là **tổng của các video đang theo dõi có dữ liệu**, không phải tổng tất cả video Wren Evans trên YouTube. Không có giá trị mẫu giả.

## Ghi chú

- Thống kê được giữ trong localStorage của từng trình duyệt.
- Website fan-made, không liên kết chính thức với Wren Evans.
- Dữ liệu trong YouTube API có thể có độ trễ.


## Cập nhật 2026-12-02 — Tinh Hà Say Hi
Đã thêm 6 performance có URL xác minh từ kênh Vie Channel - MUSIC: IDNAT, Mưa Vội Phóng, SECRET, 5 THÁNG, Bức Tranh Tháng Sáu, YEU. Có bộ lọc riêng "Tinh Hà Say Hi"; số liệu YouTube chỉ xuất hiện khi người dùng cấu hình API. Không cộng stream Spotify nếu không có số liệu nhập vào. Phiên bản này tự bổ sung danh sách mới vào dữ liệu localStorage cũ một lần.


## Spotify Dashboard (mới)
- Mở `spotify.html` để xem thống kê stream Wren Evans, gồm 48 bản ghi từ Kworb snapshot 2026-11-14.
- Có bộ lọc Tinh Hà Say Hi, xếp hạng, biểu đồ, tìm kiếm, sửa thủ công, xuất/nhập CSV, lưu localStorage.
- Không có lấy Spotify streams trực tiếp qua Spotify Web API; các số là ảnh chụp dữ liệu có ngày và nguồn.
- Đăng Netlify: tải cả thư mục lên cùng `index.html` và `spotify.html`, truy cập `/spotify.html`.


## Spotify Dashboard (mới)
- Mở `spotify.html` để xem thống kê stream Wren Evans, gồm 48 bản ghi từ Kworb snapshot 2026-11-14.
- Có bộ lọc Tinh Hà Say Hi, xếp hạng, biểu đồ, tìm kiếm, sửa thủ công, xuất/nhập CSV, lưu localStorage.
- Không có lấy Spotify streams trực tiếp qua Spotify Web API; các số là ảnh chụp dữ liệu có ngày và nguồn.
- Đăng Netlify: tải cả thư mục lên cùng `index.html` và `spotify.html`, truy cập `/spotify.html`.
