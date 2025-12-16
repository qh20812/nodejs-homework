// 4. Given the following interface, what does keyof User return?
interface User{
    userId: number;
    username: string;
}

// `keyof User` produces a union of the keys of `User`:
// type UserKeys = 'userId' | 'username'
type UserKeys = keyof User;

const key1: UserKeys = 'userId';
const key2: UserKeys = 'username';
// const keyWrong: UserKeys = 'email'; // Error: Type '"email"' is not assignable to type 'UserKeys'.

// Using `keyof` with generics — safe property access:
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const u: User = { userId: 1, username: 'alice' };
console.log(getProperty(u, 'username')); // 'alice'