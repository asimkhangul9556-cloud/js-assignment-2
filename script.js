// Step 2: JavaScript Data Types

// String
let name = "Yasar";
let city = "Peshawar";

// Number
let age = 18;
let price = 500;

// Boolean
let isStudent = true;

// Undefined
let result;

// Null
let emptyValue = null;

// Step 3: Check Data Types

console.log("String:", typeof name);
console.log("City:", typeof city);

console.log("Age:", typeof age);
console.log("Price:", typeof price);

console.log("Boolean:", typeof isStudent);

console.log("Undefined:", typeof result);

console.log("Null:", typeof emptyValue);

// Step 4: Type Conversion

// String to Number
let stringValue = "25";
let convertedNumber = Number(stringValue);

// Number to String
let numberValue = 100;
let convertedString = String(numberValue);

// String to Boolean
let textValue = "true";
let convertedBoolean = Boolean(textValue);

// Step 5: Print Converted Values

console.log("String to Number:", convertedNumber);
console.log(typeof convertedNumber);

console.log("Number to String:", convertedString);
console.log(typeof convertedString);

console.log("String to Boolean:", convertedBoolean);
console.log(typeof convertedBoolean);

// Step 6: Practice Task

// Convert non-numeric string into number
let abc = Number("abc");

console.log("ABC converted to number:", abc);
console.log(typeof abc);

// Convert 0 and 1 into Boolean
let zero = Boolean(0);
let one = Boolean(1);

console.log("Boolean of 0:", zero);
console.log("Boolean of 1:", one);

// Observations:
// Number("abc") returns NaN because abc is not a valid number.
// Boolean(0) returns false.
// Boolean(1) returns true.
