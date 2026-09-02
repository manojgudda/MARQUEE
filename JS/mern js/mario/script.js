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
    let endposition = 200;
    let jumpInterval = setInterval(() => {
        if (startposition <= endposition){
            startposition += 10;
            mario.style.bottom = startposition + "px";
        }else{
            clearInterval(jumpInterval);
            fall(); 
        }
    }, 20);

}
// FALL
function fall() {
    let startposition =200;
    let endposition = 20;
    let fallInterval = setInterval(() => {
        if (startposition >= endposition){
            startposition -= 10;
            mario.style.bottom = startposition + "px";
        }else{
            clearInterval(fallInterval);
            
        }
    }, 20);

}


// move mario left and right


// 1. Define marioPosition outside the function so it remembers the value!
// Set this to whatever Mario's starting left position is in your CSS (e.g., 0)
let marioPosition = 0; 

function moveMario(direction) {
    let activepos;

    if (direction === "left") {
        activepos = marioPosition - 10;
        mario.classList.add("flip");
    } else if (direction === "right") {
        activepos = marioPosition + 10;
        mario.classList.remove("flip");
    }
    
    // 2. We subtract mario.offsetWidth on the right side so he doesn't walk outside the container
    if (activepos >= 0 && activepos <= (game_container.offsetWidth)) {
        marioPosition = activepos;
        mario.style.left = marioPosition + "px";
    }
}

// 1. Define the starting position for the obstacle (e.g., the far right edge of the container)

function moveobstacle() {
    let obstaclePosition = game_container.offsetWidth + 50;
    obstacle.style.left = obstaclePosition + "px";

    let obstacleInterval = setInterval(() => {
        // 1. Move the obstacle to the left
        obstaclePosition -= 10;
        obstacle.style.display = "block";
        obstacle.style.left = obstaclePosition + "px";

        // 2. NEW: Check if the obstacle is off the screen
        // If it goes past -100px (completely off the left side)
        if (obstaclePosition < -50) {
            // Reset it back to the far right side!
            obstaclePosition = game_container.offsetWidth + 50; 
        }
    }, 20);
}

// 3. Call it just ONCE at the bottom of your file. 
// The setInterval inside it will keep it running forever.
moveobstacle();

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
moveobstacle();