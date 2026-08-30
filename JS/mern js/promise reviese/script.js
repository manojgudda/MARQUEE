// declaretion 
let p1 = new Promise((resolve,reject) =>{
    setTimeout(() => {
        resolve('resolved');
    }, 1000)
    setTimeout(() => {
        reject('reject');
    }, 1000)


})

console.log(p1);

p1.then((msg) => {
    console.log(msg);
})
.catch((msg) =>{
    console.log(mag);
    
})




