// STEP 1
/*
// Cat - created using a named function declaration
function Cat(name, breed) {
    this.name = name;
    this.breed = breed;
}

// Dog - created using an anonymous function expression
const Dog = function(name, breed) {
    this.name = name;
    this.breed = breed;
};
*/
// STEP 2
/*
const whiskers = new Cat("Lulu", "Lemon");
const rex = new Dog("Brusko", "Polly");
*/

// STEP 3
/*
function Animal() {
    
}

Animal.prototype.displayMessage = function() {
    prompt("The Animal has been created");
};

// Create a new Animal object
var animal = new Animal();

// Call the method
animal.displayMessage();
*/

// STEP 4
/*
function Animal(message) {
    this.message = message;
}

Animal.prototype.displayMessage = function() {
    console.log(this.message);
};

// Instantiate Animal and pass the message into the constructor
var animal = new Animal("The Animal has been created");

// Call the method
animal.displayMessage();
*/

// STEP 5
/*
function Animal(type, breed, color, height, length) {
    this.type = type;
    this.breed = breed;
    this.color = color;
    this.height = height;
    this.length = length;
}

// Instantiate the Animal object and pass in the values
var animal = new Animal(
    "Dog",
    "Golden Retriever",
    "Golden",
    "24 inches",
    "40 inches"
);

// Display the Animal object in the console
console.log(animal);
*/

// STEP 6
/*
function Animal(type, breed, color, height, length) {
    this.type = type;
    this.breed = breed;
    this.color = color;
    this.height = height;
    this.length = length;
}

// Create the Animal object
var animal = new Animal(
    "Dog",
    "Golden Retriever",
    "Golden",
    "24 inches",
    "40 inches"
);

// Loop through and display all properties
for (var property in animal) {
    prompt(property + ": " + animal[property]);
}
*/
// STEP 7
/*
function Animal(type, breed, color, height, length) {
    this.type = type;
    this.breed = breed;
    this.color = color;
    this.height = height;
    this.length = length;
}

// Public speak method
Animal.prototype.speak = function() {
    if (this.type.toLowerCase() === "dog") {
        return "The " + this.color + " dog is barking!";
    } else if (this.type.toLowerCase() === "cat") {
        return "The " + this.color + " cat is meowing!";
    }
};

// Instantiate the Animal object
var animal = new Animal(
    "Dog",
    "Golden Retriever",
    "Golden",
    "24 inches",
    "40 inches"
);

// Call the speak method
prompt(animal.speak());
*/

// STEP 8
/*
function Animal(type, breed, color, height, length) {
    // Private properties
    var type = type;
    var breed = breed;
    var color = color;
    var height = height;
    var length = length;

    // Private method
    function checkType() {
        if (type.toLowerCase() === "dog") {
            return "dog";
        } else {
            return "cat";
        }
    }

    // Privileged method
    this.speak = function() {
        return "The " + checkType() + " has made a noise!";
    };
}

// Instantiate the Animal object
var animal = new Animal(
    "Dog",
    "Golden Retriever",
    "Golden",
    "24 inches",
    "40 inches"
);

// Call the privileged method
prompt(animal.speak());
*/

// STEP 9
/*
String.prototype.findWords = function(word) {
    // 'this' refers to the string the method is called on (the paragraph)
    const regex = new RegExp(word, "gi"); // g = global, i = case-insensitive
    const matches = this.match(regex);
    const count = matches ? matches.length : 0;

    alert(`The word "${word}" was found ${count} time(s) in the paragraph.`);

    return count;
};

const paragraph = "The dog ran across the yard. The dog barked at another dog nearby.";

paragraph.findWords("dog"); // alerts: The word "dog" was found 3 time(s) in the paragraph.
*/