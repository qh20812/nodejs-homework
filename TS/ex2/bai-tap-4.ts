// Exercise 4: What is the difference between private and protected members?

// So sánh:
// - `private` members là chỉ có thể truy cập bên trong lớp khai báo nó.
// - `protected` members có thể truy cập trong lớp khai báo và các lớp kế thừa (derived classes), nhưng không thể truy cập từ các instance hoặc code bên ngoài.

// Ví dụ:

// 1) private member: chỉ truy cập trong lớp khai báo
class BasePrivate {
    private secret = 'top-secret';

    reveal() {
        console.log('Base secret:', this.secret); // OK
    }
}

class DerivedPrivate extends BasePrivate {
    show() {
        console.log(this.secret); 
    }
}

const bp = new BasePrivate();
console.log(bp.secret);
// 2) protected member: có thể truy cập trong các lớp kế thừa nhưng không thể truy cập từ các instance
class BaseProtected {
    protected secret = 'semi-secret';

    reveal() {
        console.log('Base secret:', this.secret);
    }
}

class DerivedProtected extends BaseProtected {
    show() {
        console.log('Derived can access secret:', this.secret);
    }
}

const bp2 = new BaseProtected();
console.log(bp2.secret);

// 3) constructor parameter modifiers work the same way
class User {
    constructor(private id: number, protected role: string) {}

    getId() { return this.id; } // OK
}

class Admin extends User {
    getRole() { return this.role; } // OK (protected)
}

// How to see compiler errors:
// Run `npx tsc --noEmit` or `tsc` — TypeScript will show errors where access is not allowed.
