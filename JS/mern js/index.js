// Cases
const name = "ria rai raa raa ";

console.log(name.toUpperCase());
console.log(name.toLowerCase());


// Trim
const input = "  ria rai raa raa  ";

console.log(input.trim());
console.log(input.trimStart());
console.log(input.trimEnd());


// Slice 
const str = "baliyya";

console.log(str.slice(4));
console.log(str.slice(-4));


// Split
const sentence = "I love JavaScript";
console.log(sentence.split(" "));
console.log("a,b,c".split(","));
console.log("hello".split(""));


// includes(), startsWith(), endsWith()
const url = "https://example.com/page";

console.log(url.includes("example"));
console.log(url.startsWith("https"));
console.log(url.endsWith(".com/page"));


// replace & replaceAll
const text = "I like cats. Cats are great.";

console.log(text.replace("cats", "dogs"));
console.log(text.replaceAll("Cats", "Dogs"));


// indexOf(), lastIndexOf()
const fruit = "banana"; // Renamed from 'str' to avoid SyntaxError

console.log(fruit.indexOf("a"));
console.log(fruit.lastIndexOf("a"));
console.log(fruit.indexOf("z"));