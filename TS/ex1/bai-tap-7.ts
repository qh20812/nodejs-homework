// Bài tập 7 – noUnusedLocals / noUnusedParameters
// Tạo một function có tham số hoặc biến nội bộ không sử dụng và bật 2 compiler option trên để xem cảnh báo sinh ra.

// Ví dụ: tham số không dùng (noUnusedParameters sẽ cảnh báo)
function greet(name: string, unusedParam: number) {
    console.log(`Hello, ${name}`);
}

// Ví dụ: biến cục bộ không dùng (noUnusedLocals sẽ cảnh báo)
function compute(value: number) {
    const result = value * 2; // đang được sử dụng
    const unusedLocal = 42;   // không được sử dụng — sẽ bị cảnh báo khi noUnusedLocals bật
    return result;
}
