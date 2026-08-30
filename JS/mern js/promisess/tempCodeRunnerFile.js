

let res = new Promise ((resolve , reject) => {
    console.log("5 sec passed..........")
    setTimeout(() =>{
        console.log("fetching.........")
        resolve("Data fetched successfully");
    }, 5000)
})