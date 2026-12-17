
 // This program splits a restaurant bill between friends.

const billText = "125";
const friends = 4;
const wallet = 40;

// Convert text to number
const billNumber = Number(billText);

// Calculate remainder and each friend's whole share
const remainder = billNumber % friends;
const eachPays = (billNumber - remainder) / friends;

// Check if the number of friends is even
const isEven = friends % 2 === 0;

// Check if the bill is divided exactly
const isExactSplit = remainder === 0;

// Check if the wallet has enough money and the bill is positive
const canPay = wallet >= eachPays && billNumber > 0;

// Invalid text conversion
const invalidNumber = Number("ten");
// NaN: "ten" cannot be converted to a valid number.

console.log(`Total bill: ${billNumber} GEL`);
console.log(`Friends: ${friends}`);
console.log(`Each friend pays: ${eachPays} GEL`);
console.log(`Remainder: ${remainder} GEL`);
console.log(`Even number of friends: ${isEven}`);
console.log(`Exact split: ${isExactSplit}`);
console.log(`Can pay: ${canPay}`);
console.log(`Number("ten"): ${invalidNumber}`);
