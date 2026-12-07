//So there are some data types in TypeScript that can be used to represent multiple types of values. Two of the most commonly used data types for this purpose are Union and Any.
//Union type allows us to define a variable that can hold values of multiple types. We can use the pipe (|) symbol to separate the different types.
let value: string | number;
value = "Hello";
value = 42; // This is also valid since value can be a number as well.

//Any type is a special type that can hold any value, regardless of its type. It is often used when we don't know the type of a variable in advance or when we want to allow for flexibility in our code.
let data: any;
data = "Hello";
data = 42;