// Bài tập 6 – noImplicitAny
// Viết một hàm:

// function log(value) {
// console.log(value);
// }

// Sau đó bật noImplicitAny và ghi lại lỗi xuất hiện.
// Tiếp theo, sửa hàm bằng cách thêm type annotation.

// Ví dụ ban đầu (không có type annotation):
function log(value) {
    console.log(value);
}

// Khi bật `noImplicitAny` trong `tsconfig.json`, TypeScript sẽ báo lỗi:
// Parameter 'value' implicitly has an 'any' type.
// (Để kiểm tra: bật "noImplicitAny": true và chạy `npx tsc --noEmit`)

// Sửa lại bằng cách thêm type annotation:
function logFixed(value: unknown): void {
    console.log(value);
}