//forceful type assertion
//Type assertion is a way to tell the TypeScript compiler what the type of a variable is. It allows us to override the type inference and specify a different type for a variable.
//It is used when we know more about the type of a variable than TypeScript does.
let response: any = "Hello, World!";
// Here we are asserting that response is of type string, so we can safely call string methods on it.
let message: string = (response as string).toUpperCase();
console.log(message);

//Unknown vs any

//In any type, we can perform any operation on the variable without any type checking. 

let value: any
value = "Hello";
value = 42;
value = true;

value.toUpperCase(); // This is valid, but it will throw a runtime error if value is not a string.

//In unknown type, we cannot perform any operation on the variable without first checking its type.
let unknownValue: unknown;
unknownValue = "Hello";
unknownValue = 42;
unknownValue = true;

if (typeof unknownValue === "string") {
  unknownValue.toUpperCase(); // This is now valid
}


//never 
type Role = "admin" | "user";

function getRole(role: Role) {
  if (role === "admin") {
    return "Admin";
  } 
  if (role === "user") {
    return "User";
  } 
  role; // Here TypeScript will throw an error because role is of type never, which means it can never have a value.
}
