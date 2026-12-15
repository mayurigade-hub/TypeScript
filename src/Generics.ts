//Generic Types <T>

function wrapInArray<T>(item: T): T[] {
    return [item];
}

wrapInArray(5); // returns [5]
wrapInArray("hello"); // returns ["hello"]
wrapInArray(true); // returns [true]
wrapInArray({ name: "Alice" }); // returns [{ name: "Alice" }]