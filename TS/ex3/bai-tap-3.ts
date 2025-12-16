// An Entity should have a unique identifier. The type of identifier, however, is dependent
// on the use case. In some cases, the ID might be a number, in other cases, it might be a
// string, GUID, etc. Represent the entity using a generic class.

class Entity<TId> {
    constructor(public id: TId) {}

    equals(other: Entity<TId>): boolean {
        return this.id === other.id;
    }

    toObject(): { id: TId } {
        return { id: this.id };
    }
}

const e1 = new Entity<number>(1);
const e2 = new Entity<number>(2);
console.log('e1 equals e2?', e1.equals(e2)); // false

const user = new Entity<string>('user-abc-123');
const otherUser = new Entity<string>('user-abc-123');
console.log('user equals otherUser?', user.equals(otherUser)); // true