//There are two types 
//Annotation and Inference
//Annotation is when we explicitly define the type of a variable, function parameter, or return value.

function add(a: number, b: number): number {
    return a + b;
}

//Inference is when TypeScript automatically determines the type of a variable based on its value.
let x = 10;
// Here TypeScript infers that x is of type number, now we cannot assign it a string value, it will throw an error.