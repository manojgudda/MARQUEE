function delayMsg(msg) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log(msg);
            resolve(); // CRITICAL: This tells the Promise it is done!
        }, 5000);
    });
}

// Flat chaining: Return the next promise to keep the chain moving
delayMsg("AFTER delay step 1")
    .then(() => {
        return delayMsg("delay step 2");
    })
    .then(() => {
        return delayMsg("delay step 3");
    })
    .then(() => {
        return delayMsg("delay step 4");
    });