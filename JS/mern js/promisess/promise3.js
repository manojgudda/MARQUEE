

let res = new Promise ((resolve , reject) => {

    setTimeout(() =>{
        console.log("fetching.........")
        resolve("Data fetched successfully");
    }, 5000)
})

res.then((data) => {
    console.log("res",res);

}).catch((error) => {
    console.log("res",res);
    console.log("error",error);
})