// Bài tập 1 – Type Inference
// Viết 7 biến sau và cho biết TypeScript sẽ suy luận kiểu dữ liệu nào:

let x = 42;   // number
let y = "Latte";  // string
let z = [1, false, "ts"];  // mảng (number | boolean | string)
let k = { active: true };  // object boolean
let m = [9];  // mảng number
let p;  // any
let q = [];  // mảng any