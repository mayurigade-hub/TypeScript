//Interface vs types
//Interface is a way to define the shape of an object. It can be used to define the structure of an object, including its properties and methods. Interfaces can be extended and implemented by classes.

//Type is a way to define a type alias. It can be used to define a new name for a type, including primitive types, union types, intersection types, and more. Types cannot use the extends keyword to extend another type alias in the same way interfaces do.

interface TeaRecipe {
    water: number;
    milk: number;
}

class MasalaChai implements TeaRecipe {
    water: number = 100;
    milk: number = 50;
}

//Now we can extend the TeaRecipe interface to create a new interface for a different type of tea recipe.

interface MasalaTeaRecipe extends TeaRecipe {
    spices: string[];
}

//However, types can achieve similar functionality using intersection (&).
// type TeaRecipe = {
//     water: number;
//     milk: number;
// };

// type MasalaTeaRecipe = TeaRecipe & {
//     spices: string[];
// };

// classes CAN implement object-shaped type aliases!
// type TeaRecipe = {
//     water: number;
//     milk: number;
// };

// class MasalaChai implements TeaRecipe {
//     water = 100;
//     milk = 50;
// }