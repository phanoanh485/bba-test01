# 1. JavaScript - Phạm vi của biến
Phạm vi (scope) xác định nơi mà biến có thể truy cập, trong JavaScirpt thì có 3 loại phạm vi
- Block scope (khối)
- Function scope (hàm)
- Toàn cục (global)
=> cố gắng khai báo biến trong phạm vi nhỏ nhất có thể

## 1.1 Block scope
- Var: không có block scope
- let/const: bị block bởi {}

## 1.2 Function scope
- Biến được khai báo trong một hàm.
- let/const ra ngoài hàm đều bị undifined

## 1.2 Toàn cục
- Biến được khai báo ở dòng code tự do, không nằm trong khối hoặc hàm

# 2. JavaScirpt - break & continue
- **break** dùng để thoát khỏi vòng lặp ngay lập tức
- **continue** bỏ qua phần còn lại của vòng lặp hiện tại và chuyển sang lần lặp tiếp theo

# 3. JavaScirpt - Câu điều kiện nâng cao
**Câu điều kiện** thực thi code khác nhau cho điều kiện true và false
**Ternary operator** (toán tử điều kiện): Cách viết ngắn gọn cho if..else đơn giản
VD:
```
let age = 20;
let status = (age >= 18) ? "Người lớn" : "Trẻ em";
```
# 4. JavaScript - Vòng lặp nâng cao
**for..in Loop**
- Dùng để duyệt qua một object.
**forEach Method**
- Method của Array để thực thi một function cho mỗi phần tử. Không thể dùng break hoặc continue
# 5. JavaScript - Utils function
- là hàm có sẵn trong JavaScript giúp cho code nhanh và gọn hơn.
## 5.1 String utils:
- Bỏ khoảng trắng: dùng hàm `trim`
    + `trim`: bỏ hai đầu
    + `trimStart`: bỏ đầu
    + `trimEnd`: bỏ cuối
- Chuyển đổi chữ HOA -> THƯỜNG
    + `toUpperCase`: Chữ thường -> hoa
    + `toLowerCase`: Chữ hoa -> thường
- Kiểm tra chuỗi có bao gồm chuỗi con hay không: Dùng hàm `includes`
- Cắt chuỗi: dùng hàm `split`
- Thay thế chuỗi con bằng một chuỗi con khác: dùng hàm `replace`
## 5.2 Array util
- Thêm phần tử vào mảng:
    + vào cuối: `push (<phần tử>)`
    + vào đầu: `unshift(<phần tử>)`
    + thêm vào giữa: `splice(<vị trí>, <số phần tử cần xóa>, <phần tử cần thêm vào>)`
- Xóa phần tử khối mảng
    + Xóa cuối: `pop()`
    + Xóa đầu: `shift()`
    + Xóa ở vị trí bất kỳ: `splice(<vị trí>, <số phần tử cần xóa>)`
- Tìm kiếm phần tử
    + Trả về phần tử đầu tiên hợp lệ - find()
    + Trả về tất cả các phần tử hợp lệ - filter()    
- Biến đổi mảng: `map` tạo mảng mới bằng cách áp dụng hàm lên từng phần tử của mảng gốc. Trả về mảng mới có cùng độ dài
- Sắp xếp mảng: `sort((a,b) => a - b)`
    + So sánh từng cặp phần từ a và b
    + Trả về số âm: a đứng trước b
    + Trả về số dương: b đứng trước a
    + Trả về 0: giữ nguyên thứ tự