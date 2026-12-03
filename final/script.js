
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// DOM Elements
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

// get bin digits
const binDigit1 = document.getElementById("bin-digit-1");
const binDigit2 = document.getElementById("bin-digit-2");
const binDigit3 = document.getElementById("bin-digit-3");
const binDigit4 = document.getElementById("bin-digit-4");
const binDigit5 = document.getElementById("bin-digit-5");

// get balls pegs and bins
const ballDropButton = document.getElementById("drop-ball-button");
const plinkoBall = document.getElementById("plinko-ball");
const dropButton = document.getElementById("drop-button");
const plinkoBoard = document.getElementById("plinko-board");

const pegRows = document.getElementsByClassName("peg-row");
const pegs = document.getElementsByClassName("peg");
const landingBins = document.getElementsByClassName("digit-bin");
const binDigits = document.getElementsByClassName("bin-digit");
const ballButtons = document.getElementsByClassName("ball-button");

// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Variables
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Helper Functions
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Main Functions
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

function rightKeyPressed(event) {
    if (event.key === "ArrowRight" || event.target.id === "next-digits-button") {
        if (Number(binDigit1.textContent) > 0) {
            binDigit1.textContent = (Number(binDigit1.textContent) - 1);
        }
        else if (Number(binDigit1.textContent) === 0) {
            binDigit1.textContent = 9;
        }
        if (Number(binDigit2.textContent) > 0) {
            binDigit2.textContent = (Number(binDigit2.textContent) - 1);
        }
        else if (Number(binDigit2.textContent) === 0) {
            binDigit2.textContent = 9;
        }
        if (Number(binDigit3.textContent) > 0) {
            binDigit3.textContent = (Number(binDigit3.textContent) - 1);
        }
        else if (Number(binDigit3.textContent) === 0) {
            binDigit3.textContent = 9;
        }
        if (Number(binDigit4.textContent) > 0) {
            binDigit4.textContent = (Number(binDigit4.textContent) - 1);
        }
        else if (Number(binDigit4.textContent) === 0) {
            binDigit4.textContent = 9;
        }
        if (Number(binDigit5.textContent) > 0) {
            binDigit5.textContent = (Number(binDigit5.textContent) - 1);
        }
        else if (Number(binDigit5.textContent) === 0) {
            binDigit5.textContent = 9;
        }
        // make cycle button do hover animation when right arrow key is pressed
        // add and remove pressed class
        const cycleButton = document.getElementById("next-digits-button");
        cycleButton.classList.add("pressed");
        setTimeout(() => {
            cycleButton.classList.remove("pressed");
        }, 150);
    }
}  

function leftKeyPressed(event) {
    if (event.key === "ArrowLeft" || event.target.id === "previous-digits-button") {
        if (Number(binDigit1.textContent) < 9) {
            binDigit1.textContent = (Number(binDigit1.textContent) + 1);
        }
        else if (Number(binDigit1.textContent) === 9) {
            binDigit1.textContent = 0;
        }
        if (Number(binDigit2.textContent) < 9) {
            binDigit2.textContent = (Number(binDigit2.textContent) + 1);
        }
        else if (Number(binDigit2.textContent) === 9) {
            binDigit2.textContent = 0;
        }
        if (Number(binDigit3.textContent) < 9) {
            binDigit3.textContent = (Number(binDigit3.textContent) + 1);
        }
        else if (Number(binDigit3.textContent) === 9) {
            binDigit3.textContent = 0;
        }
        if (Number(binDigit4.textContent) < 9) {
            binDigit4.textContent = (Number(binDigit4.textContent) + 1);
        }
        else if (Number(binDigit4.textContent) === 9) {
            binDigit4.textContent = 0;
        }
        if (Number(binDigit5.textContent) < 9) {
            binDigit5.textContent = (Number(binDigit5.textContent) + 1);
        }
        else if (Number(binDigit5.textContent) === 9) {
            binDigit5.textContent = 0;
        }
        const cycleButton = document.getElementById("previous-digits-button");
        cycleButton.classList.add("pressed");
        setTimeout(() => {
            cycleButton.classList.remove("pressed");
        }, 150);
    }
}

function calcBallDropPath() {
    const currentDigits = [
        Number(binDigit1.textContent),
        Number(binDigit2.textContent),
        Number(binDigit3.textContent),
        Number(binDigit4.textContent),
        Number(binDigit5.textContent)
    ];
    
    // BST Stuff
    const peg1 = new Node("A");
    const peg2 = new Node("B");
    const peg3 = new Node("C");
    const peg4 = new Node("D");
    const peg5 = new Node("E");
    const peg6 = new Node("F");
    const peg7 = new Node("G");
    const peg8 = new Node("H");
    const peg9 = new Node("I");
    const peg10 = new Node("J");
    const bin1 = new Node(currentDigits[0]);
    const bin2 = new Node(currentDigits[1]);
    const bin3 = new Node(currentDigits[2]);
    const bin4 = new Node(currentDigits[3]);
    const bin5 = new Node(currentDigits[4]);

    const rows = [[peg1], [peg2, peg3], [peg4, peg5, peg6], [peg7, peg8, peg9, peg10], 
                  [bin1, bin2, bin3, bin4, bin5]];

    for (let i = 0; i < rows.length; i++) {
        for (let j = 0; j < rows[i].length; j++) {
            if (i < rows.length - 1) {
                rows[i][j].left = rows[i + 1][j];
                rows[i][j].right = rows[i + 1][j + 1];
            }
        }
    }

    // random traversal of the BST to simulate ball drop
    let currentNode = peg1;
    let path = [currentNode.value];
    while (currentNode.left && currentNode.right) {
        const randomChoice = Math.random() < 0.5 ? "left" : "right";
        currentNode = currentNode[randomChoice];
        path.push(currentNode.value);
    }
    let binIndex = rows[4].indexOf(currentNode);
    console.log(path);
    console.log(binIndex);

    return { path, binIndex };
}

function dropBall(event) {

    const currentDigits = [
        Number(binDigit1.textContent),
        Number(binDigit2.textContent),
        Number(binDigit3.textContent),
        Number(binDigit4.textContent),
        Number(binDigit5.textContent)
    ];

    if (event.key === " " || event.target === ballDropButton || event.target === dropButton) {
        const { path, binIndex } = calcBallDropPath();
        for (let i = 0; i < path.length; i++) {
            plinkoBall.style.transform = `translateX(${path[i]}px)`;
        }

    }
}
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Event Functions
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

document.addEventListener("keydown", rightKeyPressed);
document.addEventListener("click", rightKeyPressed);
document.addEventListener("keydown", leftKeyPressed);
document.addEventListener("click", leftKeyPressed);
ballDropButton.addEventListener("click", dropBall);
dropButton.addEventListener("click", dropBall);
document.addEventListener("keydown", dropBall);

// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Execute Functions
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+