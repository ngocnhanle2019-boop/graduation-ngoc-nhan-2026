# The Graduation Post — Ngọc Nhẫn

Thiệp mời tốt nghiệp Thạc sĩ, Class of 2026. Phiên bản website tĩnh dùng HTML, CSS và JavaScript thuần, không cần đăng nhập, cơ sở dữ liệu hay API.

## Xem thiệp

- Bản mẫu: mở `index.html`.
- Ông xã yêu Quốc Huy: `index.html?guest=quoc-huy`
- chị Minh Thor: `index.html?guest=minh-thor`

Sau khi GitHub Pages được bật, nếu địa chỉ trang là `https://TEN-TAI-KHOAN.github.io/TEN-REPO/`, hai link tương ứng là:

- `https://TEN-TAI-KHOAN.github.io/TEN-REPO/?guest=quoc-huy`
- `https://TEN-TAI-KHOAN.github.io/TEN-REPO/?guest=minh-thor`

Thay tên tài khoản và tên repository bằng thông tin thật. Đây chỉ là mẫu đường dẫn, không phải một website đã xuất bản.

## Thêm ảnh khách mời

Đặt ảnh JPG thật vào thư mục `images/`, đúng tên:

| Khách mời | Tên file |
|---|---|
| Ông xã yêu Quốc Huy | quoc-huy.jpg |
| chị Minh Thor | minh-thor.jpg |

Không có ảnh cũng không sao: khung ảnh tự ẩn, nội dung thiệp mở rộng tương ứng. Ảnh bìa của Ngọc Nhẫn đã có sẵn. Ảnh khách mời chưa có trong ZIP vì người dùng chưa cung cấp file ảnh riêng để đưa vào bản tĩnh.

## Đổi hoặc thêm khách mời

Mở `guests.js` bằng trình chỉnh sửa văn bản. Thêm một mục với khóa không dấu, không khoảng trắng, ví dụ:

```js
"thanh-an": {
  name: "Chị Thanh An",
  photo: "./images/thanh-an.jpg"
}
```

Đặt dấu phẩy ngăn cách giữa các mục trong danh sách. Link mới: `?guest=thanh-an`. Nếu không muốn dùng ảnh, đặt `photo: ""`.

## Cập nhật ngày, giờ và địa điểm

Mở `index.html`, tìm các dòng "Sẽ cập nhật" tại trang 3 và thay bằng thông tin chính thức. Giữ nguyên cấu trúc thẻ HTML. Có thể bỏ dòng ghi chú "Thông tin chính thức sẽ được bổ sung trước khi gửi thiệp." sau khi đã điền đủ.

## Đưa lên GitHub Pages

1. Giải nén ZIP. Tạo repository GitHub dành cho thiệp.
2. Tải toàn bộ nội dung bên trong ZIP lên thư mục gốc của repository (có `index.html`, `style.css`, `script.js`, `guests.js` và `images/`).
3. Trong cấu hình GitHub Pages của repository, chọn xuất bản từ nhánh chứa các file, thư mục gốc, rồi lưu.
4. Khi hiện URL Pages, ghép tham số `?guest=quoc-huy` hoặc `?guest=minh-thor` vào cuối link.
5. Mở cả hai link để kiểm tra trước khi gửi.

## Lưu ý riêng tư

Vì đây là website tĩnh, danh sách tên và các ảnh đưa lên repository/website công khai sẽ có thể được đọc bởi người truy cập. Chỉ tải lên ảnh khách mời khi đã có sự đồng ý của họ. Không đưa mã xác thực, mật khẩu hay dữ liệu quản lý cũ vào repository.

Bản ZIP này không thay đổi website thiệp trực tuyến hiện tại. Sau khi kiểm tra bản GitHub Pages, bạn có thể quyết định tiếp tục dùng bản nào.
