// Bài tập 5 – Functions

// Viết hàm:

// function computeTotal(price: number, tax: number): number;

// Yêu cầu:
// Thử không trả về giá trị để quan sát lỗi của compiler.

// Hàm định nghĩa nhưng KHÔNG trả về giá trị (sẽ gây lỗi khi kiểm tra type):
function computeTotal(price: number, tax: number): number {
    const total = price + price * tax;
    // intentionally missing `return total;` to trigger compiler error
}

// Gọi hàm (trong môi trường có type checking, sẽ báo lỗi vì trả về `void`/`undefined` thay vì `number`):
const total = computeTotal(100, 0.1);
console.log('Total:', total);