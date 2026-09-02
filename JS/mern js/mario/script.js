// 1. jump / fall
// 2. move left / right
// 3. move obstacle continuously
// 4. collision logic
// 5. game over logic
// 6. score

let game_container = document.querySelector(".game-container");
let score = document.querySelector(".score h1");
let mario = document.querySelector(".mario");
let obstacle = document.querySelector(".obstacle");

// jump logic
function jump() {
    let startposition = 0;
    let endposition = 500;
    let jumpInterval = setInterval(() => {
        if (startposition <= endposition){
            startposition += 10;
            mario.style.bottom = startposition + "px";
        }else{
            clearInterval(jumpInterval);
        }
    }, 10);

}
function fall(){
    
}

// move mario left and right
function moveMario(direction) {

}

window.addEventListener("keydown", (e) => {
    switch (e.key) {

        // jump
        case " ":
        case "w":
        case "W":
        case "ArrowUp":
            jump();
            break;

        // left
        case "ArrowLeft":
        case "a":
        case "A":
            moveMario("left");
            break;

        // right
        case "ArrowRight":
        case "d":
        case "D":
            moveMario("right");
            break;
    }
});