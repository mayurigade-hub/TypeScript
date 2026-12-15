//Interface intro

interface Chai {
    flavor: string,
    price: number,
    milk?: boolean;
}

const gingerChai: Chai = {
    flavor: "Ginger",
    price: 3.0,
    milk: true  
}

//Interfaces for Functions

interface discountCalculator {
    (price: number): number;
}

const calculateDiscount: discountCalculator = (p) => {
    return p * 0.9; // 10% discount
}

interface TeaMaker {
    start(): void;
    stop(): void;
}

const machine: TeaMaker = {
    start() {
        console.log("Tea machine started");
    },
    stop() {
        console.log("Tea machine stopped");
    }
}

//Index Signatures
interface ChaiRatings {
    [flavor: string]: number;
}

const ratings: ChaiRatings = {
    "Ginger": 4.5,
    "Masala": 4.8,
    "Green": 4.2
}

//Interface Merging

interface User {
    name: string;
}

interface User {
    age: number;
}

const u:User = {
    name: "John",
    age: 30
}