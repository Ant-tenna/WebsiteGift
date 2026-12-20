// 1. grab the glass from the page

const glass = document.querySelector(".magnifying-glass");
const picture = document.querySelector("#picture")
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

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

    stage.className = "stage";
    // e. check: is the glass on the website object?
    for (const candy of candies) {
    if (x === candy.offsetLeft && y === candy.offsetTop) {
        candy.classList.add("big");
        stage.classList.add("open-" + candy.id);
        new Audio("sound.mp3").play();
    } else {
        candy.classList.remove("big");
    }
}
};

const puzzleDrawer = document.querySelector("#puzzle-drawer");
const pieces = puzzleDrawer.querySelectorAll(".piece");

let held = null;     // the piece being dragged right now
let grabX = 0;       // where inside the piece it was grabbed
let grabY = 0;

function release() {
    if (held) held.classList.remove("held");
    held = null;
}

for (const piece of pieces) {

    piece.addEventListener("pointerdown", function (event) {
        const box = piece.getBoundingClientRect();
        const k = box.width / piece.offsetWidth;
        held = piece;
        grabX = (event.clientX - box.left) / k;
        grabY = (event.clientY - box.top) / k;
        piece.setPointerCapture(event.pointerId);

        piece.classList.add("held");
    });


    piece.addEventListener("pointermove", function (event) {
        if (held !== piece) return;
        const drawerBox = puzzleDrawer.getBoundingClientRect();
        const k = drawerBox.width / puzzleDrawer.offsetWidth;
        let left = (event.clientX - drawerBox.left) / k - grabX;
        let top = (event.clientY - drawerBox.top) / k - grabY;

        left = Math.max(0, Math.min(left, puzzleDrawer.clientWidth - piece.offsetWidth));
        top = Math.max(0, Math.min(top, puzzleDrawer.clientHeight - piece.offsetHeight));

        piece.style.left = left + "px";
        piece.style.top = top + "px";
    });

    piece.addEventListener("pointerup", release);

    piece.addEventListener("pointercancel", release);
}

//pictrue 30 180
//letter 170 370
// puzzle 580 370
// song 720 180
// other 360 30