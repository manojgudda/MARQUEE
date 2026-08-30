const promise1 = new Promise((resolve , reject ) => {
    setTimeout(() => {
        resolve("foo");
    }, 1000);
});


promise1.then((value) => {
    console.log(value); // "foo"
})

console.log(promise1); // Promise { <pending> }