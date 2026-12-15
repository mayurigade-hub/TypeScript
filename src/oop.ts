//class and constructor

class Chai{
    flavor: string;
    price: number;

    constructor(flavor: string, price: number){
        this.flavor = flavor;
        this.price = price;
    }
}

const chai1 = new Chai("Masala", 20);


//Access Modifiers - public & private

//public - can be accessed anywhere
//private - can be accessed only within the class

//but using reveal method or any other method, we can access private variable outside the class

class Coffee{
    public flavor: string = "Masala";

    private secretIngredient: string = "Sugar";

    revealSecretIngredient(){
        return this.secretIngredient;
    }
}

const c = new Coffee();
c.revealSecretIngredient(); // returns "Sugar"


//protected - can be accessed within the class and its inherited classes
class Shop {
    protected shopName: string = "Chai corner";
}

class Branch extends Shop{
    getShopName(){
        return this.shopName;
    }
}
new Branch().getShopName(); // returns "Chai corner"

//getters and setters 
class Tea{
    private _sugar: number = 10;

    get sugar() {
        return this._sugar;
    }

    set sugar(value: number) {
        this._sugar = value;
    }
}

const tea = new Tea();
tea.sugar = 15; // sets the sugar value to 15


//static methods and properties
//In simple words, static methods and properties are those that belong to the class itself rather than to any specific instance of the class. This means that you can access static methods and properties without creating an instance of the class.

//Here there is a class called EkChai that has a static property called shopName. This property is associated with the class itself, rather than with any specific instance of the class. You can access this static property directly using the class name, without needing to create an instance of the class.


class EkChai{
    static shopName = "Chai corner";
    constructor(public flavor: string, public price: number){}
}
console.log(EkChai.shopName); // returns "Chai corner"


//Abstract classes
//Here is an abstract class called Beverage that has an abstract method called makeBeverage. This method is declared but not implemented in the abstract class. Any class that extends the Beverage class must provide an implementation for the makeBeverage method.
abstract class Beverage {
    abstract makeBeverage(): void;
}

class CoffeeBeverage extends Beverage {
    makeBeverage(): void {
        console.log("Making coffee...");
    }
}

const coffeeBeverage = new CoffeeBeverage();
coffeeBeverage.makeBeverage(); // returns "Making coffee..."