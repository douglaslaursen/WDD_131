// 1. Set up cavas/character object
let canvas = document.querySelector("canvas");
canvas.width = 500;
canvas.height = 500;

const character = {
    x: 10,
    y: 450,
    image: new Image(),
    velocityY: 0,
};

const obstacle = {
    x: 300,
    y: 450,
    image: new Image(),
};

const gravity = 0.3;

let context = canvas.getContext("2d");

// load an image
character.image.src = "images/apprentice-ranger-child.png";
character.image.onload = function() {
    context.drawImage(character.image, character.x, character.y, 50, 50)
};


// game loop
// setInterval (update, 10) // works great but down below is better
requestAnimationFrame(update);

function update(){
    requestAnimationFrame(update);

    // Clear the screen each time
    context.clearRect(0, 0, 500, 500);

    // change character position
    character.velocityY += gravity;
    character.y = Math.min(character.velocityY + character.y, 450);

    // redraw character
    context.drawImage(character.image, character.x, character.y, 50, 50)

    // detect collisions
}


window.addEventListener("keydown", e => {
    if (e.code == "Space") {
        character.velocityY = -10;
        console.log(character.y)
    }
});