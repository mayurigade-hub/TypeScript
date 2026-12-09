//Partial <T> constructs a type with all properties of T set to optional.

type chai = {
    name:string;
    price:number;
    isHot:boolean;
}

const updateChai = (updates: Partial<chai>) => {
    console.log(updates);
}

updateChai({name:"Masala Chai"}); // This is valid because name is a property of chai and it is optional in the Partial<chai> type.

//Required <T> constructs a type with all properties of T set to required.

type coffee = {
    name?:string;
    quantity?:number;
}

const updateCoffee = (updates: Required<coffee>) => {
    console.log(updates);
}

updateCoffee({name:"Espresso", quantity:2}); // This is valid because both name and quantity are required in the Required<coffee> type.


//pick <T, K extends keyof T> constructs a type by picking the set of properties K from T.

type tea = {
    name:string;
    price:number;
    isHot:boolean;
}

const updateTea = (updates: Pick<tea, "name" | "price">) => {
    console.log(updates);
}

updateTea({name:"Green Tea", price:2.5}); // This is valid because name and price are properties of tea and they are picked in the Pick<tea, "name" | "price"> type.


//Omit <T, K extends keyof any> constructs a type by picking all properties from T and then removing K.

type latte = {
    name:string;
    price:number;
    isHot:boolean;
}

const updateLatte = (updates: Omit<latte, "isHot">) => {
    console.log(updates);
}

updateLatte({name:"Cappuccino", price:3.5}); // This is valid because isHot is removed from the Omit<latte, "isHot"> type.