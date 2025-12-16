// Bài tập 2 – Kiểm tra đối tượng
// Khai báo một object với kiểu:

interface Account {
    id: number;
    username: string;
    isAdmin: boolean;
}

// Sau đó tạo một biến account gán object KHÔNG đầy đủ property để kiểm tra lỗi compile.
const account: Account = {
    id: 1,
    username: 'john_doe',
    // isAdmin: missing -> TypeScript sẽ báo lỗi ở đây
};