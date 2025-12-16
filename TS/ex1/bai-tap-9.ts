// Bài tập 9 – Object Methods
// Tạo một object kiểu:

// {
// id: number;
// name: string;
// retired: (date: Date) => void;
// }

// Gán một phương thức retired nhưng không nhận tham số Date và kiểm tra lỗi.

interface Employee {
    id: number;
    name: string;
    retired: (date: Date) => void;
}

// Thử gán phương thức thiếu tham số (sẽ gây lỗi vì signature không khớp)
const employee: Employee = {
    id: 1,
    name: 'Alice',
    retired() {
        console.log('Retired without date');
    }
};