class Animal{
    makeSound(){
        console.log("Animal Sound");
    }
}
class Dog extends Animal{
     makeSound(){
        console.log("Dog says: Woof Woof");
    }
}

class Cat extends Animal{
    makeSound(){
        console.log("Cat says: Meow Meow");
    }
}
let dog = new Dog();
dog.makeSound();

let cat = new Cat();
cat.makeSound();