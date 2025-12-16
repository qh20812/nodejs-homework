// Bài tập 10 – Tạo Custom Type

// Dựa trên cheat sheet, tạo type:

type Employee = {
    id: number;
    name: string;
    department: string;
    computeSalary: (hours: number) => number;
};

// Tạo một biến john: Employee nhưng cố ý gán sai kiểu một trong các property để TypeScript báo lỗi.
const john: Employee = {
    id: 1,
    name: 'John Doe',
    department: 101, // lỗi: number không thể gán cho string
    computeSalary(hours: number) {
        return hours * 20;
    }
};