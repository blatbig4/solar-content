# solar-content — CHỈ nội dung web (huongdan + sanpham + gioithieu)
Cửa sổ Claude này CHỈ sửa file trong repo này.
KHÔNG đụng tới SOLAR CLOUD (app/DB/.env/server) — đó là repo khác.
- huongdan/index.html : trang hướng dẫn (+ các trang sản phẩm con)
- sanpham/index.html  : trang sản phẩm (sửa nội dung trong <div id="content">)
- gioithieu/           : trang giới thiệu (trang chủ) + trang thống kê lượt vào. Do cửa sổ TRANG GIỚI THIỆU lo, bản nguồn ở _DESIGN\gioithieu-moi\v2, KHÔNG sửa tay ở đây.
  Hình giữ trong trình duyệt 1 ngày: đổi hình thì đặt tên mới. site-nav.js và chat-widget.js vẫn ở kho SOLAR CLOUD.
Sửa xong: git add -A && git commit -m "..." && git push. VPS tự pull ~2 phút.
