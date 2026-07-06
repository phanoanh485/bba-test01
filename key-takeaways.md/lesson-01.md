# 1. Playwright
- Playwright là một framework
- Ưu điểm:
    + Cross browser: hỗ trợ các trìn duyệt phổ biến
    + Cross platform: code một lần chạy trên nhiều hệ điều hành
    + Tính năng "xịn sò": auto watting, auto-retry, assertion giúp giảm flaky tests (lúc pass, lúc fail)
    + Reprot đầy đủ thông tin: pass/fail theo từng loại trình duyệt, chi tiết từng thời điểm
    + Code gen: thao tác để sinh ra code
# 2. NVM
- Node Version Manager = quản lý các phiên bản NodeJs (công cụ chạy code)
- Có thể cài trực tiếp NodeJS nhưng dùng thông qua NVM là vì dễ chuyển đổi các phiên bản NodeJS
# 3. Git & GitHub
- Git: quản lý source code
- GitHub: chia sẻ code, làm việc nhóm
# 4. Cấu hình Git
Một số cấu hình mặc định:
- Config username (tên người dùng):
`git config --global user.name "<tên bạn>"`
- Config email (địa chỉ email):
`git config --global user.email "<email của bạn>"`
- Config branch default (nhánh mặc định):
`git config --global init.defaultBranch main`

# 5. VS Code
- Công cụ để viết code
- Cài đặt Playwright extension
- Đổi termial mặc định
    + Ctrl + Shift + P: hiển thị hộp thoại
    + Tìm kiếm: Termial defaul
    + Chọn: terminal: Select default profile
    + Chọn Git Bash
    + kiểm tra lại
# 6. Kết nối với GitHub
- SSH Key:
    + Cặp khóa (2 cái)
        - id_rsa và id_rsa.pub
        - id_rsa: cần giữ bị mật
        - id_rsa.pub: có thể gửi cho người khác
    + Giúp xác thực đăng nhập trở nên dễ dàng hơn
    + Lưu ở ~/.ssh
    + "~" địa diện cho thư mục home
    + Tạo SSH Keys: `ssh-keygen -t rsa -b 4096 - C "your email"
    + Lấy nội dung ssh key = cat ~/.ssh/id_rsa.pub
# 7. Cài đặt Playwright
- Khởi tạo playwright: `npm init playwright@latest`
# 8. Đẩy code lên GitHub
- Tạo rêp trên git hub
- Khởi tạo repo local: `git init`
- Liên kết repository vừa tạo với Git: `git remote add origin <ssh_link>`
- Thêm code: `git add .`
- Thêm commit: `git commit -m”init project”`
- Push code: `git push origin main`