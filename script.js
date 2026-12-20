// 1. grab the glass from the page

const glass = document.querySelector(".magnifying-glass");
const picture = document.querySelector("#picture")
const candies = document.querySelectorAll(".object");

// 2. remember where the glass is (x and y)

let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if(!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowRight") x += 10;
    if (event.key === "ArrowLeft") x -= 10;

    // c. limit: don't let them leave the desk

    if (x < 0) x = 0;
    if (x > 850) x = 850;
    if (y < 0) y = 0;
    if (y > 480) y = 480;


    // d. move: put the glass at the new position

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";
    console.log(x, y);

    // e. check: is the glass on the website object?
    for (const candy of candies) {
    if (x === candy.offsetLeft && y === candy.offsetTop) {
        candy.classList.add("big");
    } else {
        candy.classList.remove("big");
    }
}
};

//pictrue 30 180
//letter 170 370
// puzzle 580 370
// song 720 180
// other 360 30