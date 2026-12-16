//Generic Types <T>

function wrapInArray<T>(item: T): T[] {
    return [item];
}

wrapInArray(5); // returns [5]
wrapInArray("hello"); // returns ["hello"]
wrapInArray(true); // returns [true]
wrapInArray({ name: "Alice" }); // returns [{ name: "Alice" }]

//Multi-Generic Types <T, U>

function pair<A, B>(a: A, b: B): [A, B] {
    return [a, b];
}

pair(1, "one"); // returns [1, "one"]
pair(true, { name: "Alice" }); // returns [true, { name: "Alice" }]

//Generic Interfaces
interface Box<T> {
    content: T;
}

const numberBox: Box<number> = { content: 42 };
const stringBox: Box<string> = { content: "Hello" };


//Application of Generic Types in Real World Scenarios

//1. API Response Handling
interface ApiResponse<T> {
    data: T;
    status: number;
}

const userResponse: ApiResponse<{ name: string; age: number }> = {
    data: { name: "Alice", age: 30 },
    status: 200
}


