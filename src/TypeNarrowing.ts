//Type narrowing is a technique in TypeScript that allows us to narrow down the type of a variable based on certain conditions. This can help us write more type-safe code and avoid runtime errors.

function getChai(kind: string | number) {
    if (typeof kind === "string") {
        // Here TypeScript narrows down the type of kind to string, so we can safely call string methods on it.
        return kind.toUpperCase();
    } else {
        // Here TypeScript narrows down the type of kind to number, so we can safely perform arithmetic operations on it.
        return kind * 2;
    }
}

//User-defined Type Guards
//also we can define our own type guards to narrow down the type of a variable. A type guard is a function that checks if a variable is of a certain type and returns a boolean value.

type Cat = { meow: () => void };
type Dog = { bark: () => void };

function isCat(animal: Cat | Dog): animal is Cat {
    return (animal as Cat).meow !== undefined;
}

function makeSound(animal: Cat | Dog) {
    if (isCat(animal)) {
        // Here TypeScript narrows down the type of animal to Cat, so we can safely call the meow method on it.
        animal.meow();
    } else {
        // Here TypeScript narrows down the type of animal to Dog, so we can safely call the bark method on it.
        animal.bark();
    }
}


//animal is Cat
// This is the important concept!
// It tells TypeScript:
// "If this function returns true, treat animal as a Cat."
// This is called a Type Predicate.