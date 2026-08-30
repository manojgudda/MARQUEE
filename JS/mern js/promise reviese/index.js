console.log("start");
Promise.resolve().then(() => {
    console.log("Promise resolved");
});

setTimeout(() => {
    console.log("Timeout executed");
}, 1000);

console.log('end');
