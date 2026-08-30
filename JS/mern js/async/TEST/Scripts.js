var repeater = () => {
    console.log("heloo bhai , kaisa hoo");
} 

repeater();

// higher order funtions

function so( name = "manoj"){
return name + "some thing..." 
}

so(name,"adi");


function manu(callback){
    console.log("hello hi hi helloo");
    callback();
}

function kuchbi(){
    console.log("hehehehe");
    
}

kuchbi(manu());

