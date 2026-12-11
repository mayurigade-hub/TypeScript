//types for array of numbers and strings

const numbers: number[] = [1, 2, 3, 4, 5];
const strings: string[] = ["one", "two", "three", "four", "five"];

//types for array of objects

type Person = {
    name: string;
    age: number;
}

const people: Person[] = [
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 }
];


//readonly array
const readonlyNumbers: ReadonlyArray<number> = [1, 2, 3, 4, 5];
//readonlyNumbers.push(6); // Error: Property 'push' does not exist on type 'readonly number[]'.


//Multi-dimensional array
const matrix: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];


//tuple s fixed length and types of elements in the array. It can have different types of elements at different positions.
const tuple: [string, number] = ["Alice", 25];

//tuple with optional elements
const optionalTuple: [string, number?] = ["Alice"];

//tuple with rest elements
const restTuple: [string, ...number[]] = ["Alice", 25, 30, 35];

//tuple with readonly elements
const readonlyTuple: readonly [string, number] = ["Alice", 25];
//readonlyTuple[0] = "Bob"; // Error: Index signature in type 'readonly [string, number]' only permits reading.


//enum is a way to define a set of named constants. It can be used to represent a collection of related values.
enum Color {
    Red,
    Green,
    Blue
}

const color: Color = Color.Red;