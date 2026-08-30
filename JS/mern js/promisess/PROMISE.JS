

// Renamed the function to avoid using the 'async' keyword
function aysnc(resolve , reject) {
    // Fixed the capitalization to 'setTimeout'
    console.log("start");
   let res = setTimeout(() => {
        console.log("data is successfully fetched");

        // Call the resolve function to indicate that the timer has completed
        resolve("promise resolved"); 

        reject("the time is out for async function and promise rejected"); // Call the reject function to indicate an error
           
    }, 1000); // A 1-second (1000 millisecond) timer is started in the background.
    
    return res; // Return the timeout ID
}
// After 1 second passes, "the time is out for async function" is printed to the console.



let p = new Promise(aysnc) // promise creation
console.log("p" , p);   // STATUS OF PROMISE



// promise consumption
p.then((data) =>{
    console.log("p" , p);
    console.log("data : " , data);
    
})
.catch((error) => { // if resolve is commented out then it catches of it give out an error;
    console.log("p" , p);
    console.log("error : " , error );
    
})


