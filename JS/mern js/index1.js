// repeat()
console.log("ab".repeat(3)); // "ababab"


// Template Literals
const personName = "Nikhil"; // Renamed from 'name' to avoid SyntaxError
const age = 25;

// Added the missing closing backtick at the end of the string
console.log(`My name is ${personName} and I am ${age} years old.`);


function sum(){
    // funtion scope
    if(1 ){ // block scope
        let b = 20;
        console.log(b);
         console.log("inside if block" , b);
        
    }
    console.log("outside if block" , b);
    
}

sum();



