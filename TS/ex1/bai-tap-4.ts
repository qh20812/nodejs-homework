// Bài tập 4 – Enums
// Tạo enum tên OrderStatus với các giá trị:

// Pending
// Shipped
// Delivered
// Cancelled

// Tạo biến status kiểu OrderStatus và thử gán cho nó một giá trị không thuộc enum.

// Sử dụng string enum để ví dụ rõ ràng:
enum OrderStatus {
    Pending = 'Pending',
    Shipped = 'Shipped',
    Delivered = 'Delivered',
    Cancelled = 'Cancelled',
}

// Gán sai giá trị (sẽ gây lỗi biên dịch vì 'Returned' không thuộc OrderStatus):
const status: OrderStatus = 'Returned';