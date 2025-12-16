// Bài tập 3 – Tuples
// Tạo một tuple tên product gồm:
// ID: number
// Tên: string
// Giá: number
// Sau đó thử gán sai thứ tự để xem TypeScript báo lỗi gì.

// Tuple đúng:
const product: [number, string, number] = [1, 'Apple', 9.99];

// Thử gán sai thứ tự (sẽ gây lỗi biên dịch vì type không khớp):
const productWrong: [number, string, number] = ['Apple', 1, 9.99];