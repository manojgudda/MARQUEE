function delay(){
    return new Promise((resolve , reject ) => {
        setTimeout(() => {
            if(1){
                resolve(msg);
            }else{
                reject(msg);
            }
        },1000)
    })
}

delay("step1")
.then((msg) => {
    console.log(msg);
})
.catch((msg) => {
    console.log(msg)
})