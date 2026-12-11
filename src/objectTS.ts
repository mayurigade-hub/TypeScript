//Objects in TS

type Tea = {
    name: string;
    price: number;
    ingredients: string[];
}

const adrakChai: Tea = {
    name: "Adrak Chai",
    price: 2.5,
    ingredients: ["water", "milk", "ginger", "tea leaves"]  
};

//DuckTyping is a concept in programming where the type or class of an object is determined by its behavior (methods and properties) rather than its explicit declaration. In TypeScript, this means that if an object has the required properties and methods, it can be treated as a certain type, even if it doesn't explicitly implement that type.
//And even you can add extra properties to the object and it will still be considered of that type as long as it has the required properties.

//If it looks like a duck and quacks like a duck, then it must be a duck.

type Cup = { size: string };
let smallCup: Cup = { size: "small" };

let bigCup = { size: "big", color: "red" };

smallCup = bigCup; // This is also valid because smallCup has the required property size, even though it doesn't have the extra property color.


//In conlclusion
//TypeScript doesn't necessarily care about the object's declared type name. It checks whether the required structure is present.