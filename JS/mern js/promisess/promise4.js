// l. for 5 sec and print sec passed"
// only tken 5 Sect' Skouu get printed
// ; use promise and .then() .catch()

function async(resolve , reject ){
    setTimeout(() => {
    console.log("5 seconds have passed");
    resolve()
    // reject()
},5000)
}

new Promise(async)
.then(() => {
    console.log("after 5 sec");
})
.catch((e) => {
    console.log("error",e);
})