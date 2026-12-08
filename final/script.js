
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

// get phone digits
const phoneDigit1 = document.getElementById("phone-digit-1");
const phoneDigit2 = document.getElementById("phone-digit-2");
const phoneDigit3 = document.getElementById("phone-digit-3");
const phoneDigit4 = document.getElementById("phone-digit-4");
const phoneDigit5 = document.getElementById("phone-digit-5");
const phoneDigit6 = document.getElementById("phone-digit-6");
const phoneDigit7 = document.getElementById("phone-digit-7");
const phoneDigit8 = document.getElementById("phone-digit-8");
const phoneDigit9 = document.getElementById("phone-digit-9");
const phoneDigit10 = document.getElementById("phone-digit-10");

const phoneDigits = document.getElementsByClassName("phone-digit");
const submitButton = document.getElementById("submit-button");
const backspaceButton = document.getElementById("backspace-button");


// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Variables
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

let enteredDigits = "";

class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Functions
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

function updateEntry() {

    phoneDigit1.textContent = enteredDigits[0] || "";
    phoneDigit2.textContent = enteredDigits[1] || "";
    phoneDigit3.textContent = enteredDigits[2] || "";
    phoneDigit4.textContent = enteredDigits[3] || "";
    phoneDigit5.textContent = enteredDigits[4] || "";
    phoneDigit6.textContent = enteredDigits[5] || "";
    phoneDigit7.textContent = enteredDigits[6] || "";
    phoneDigit8.textContent = enteredDigits[7] || "";
    phoneDigit9.textContent = enteredDigits[8] || "";
    phoneDigit10.textContent = enteredDigits[9] || "";

    for (let i = 0; i < phoneDigits.length; i++) {
        phoneDigits[i].classList.remove("highlight");
        phoneDigits[i].classList.remove("current-digit");
    }
    if (enteredDigits.length < phoneDigits.length) {
        phoneDigits[enteredDigits.length].classList.add("highlight");
        phoneDigits[enteredDigits.length].classList.add("current-digit");
        submitButton.classList.remove("highlight");
        submitButton.disabled = true;
    }
    else if (enteredDigits.length === phoneDigits.length) {
        submitButton.classList.add("highlight");
        submitButton.disabled = false;
    }
    else if (enteredDigits.length > phoneDigits.length) {
        submitButton.classList.remove("highlight");
        submitButton.disabled = true;
        window.alert("You have entered more than 10 digits. Please backspace to remove extra digits.");
    }

    backspaceButton.disabled = enteredDigits.length === 0;
}

function backspace(event) {
    if (enteredDigits.length > 0) {
        enteredDigits = enteredDigits.slice(0, -1);
        updateEntry();
    }
}

function submitEntry(event) {
    if (enteredDigits.length === phoneDigits.length) {
        console.log(`Submitted phone number: ${enteredDigits}`);
        window.alert(`Submitted phone number: ${enteredDigits}`);
        enteredDigits = "";
        updateEntry();
    }
}

function rightKeyPressed(event) {
    if (event.key === "ArrowRight" || event.currentTarget.id === "next-digits-button") {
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
    if (event.key === "ArrowLeft" || event.currentTarget.id === "previous-digits-button") {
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
    if (event.key === " " || event.currentTarget === ballDropButton || event.currentTarget === dropButton) {
        plinkoBall.style.transform = "translate(0px, 0px)";
        const { path, binIndex } = calcBallDropPath();
        let currentPegIndex = 0;

        function moveToNextPeg(startingX, startingY) {
            if (currentPegIndex < path.length - 1) {
                const nextPegLetter = path[currentPegIndex];
                const pegIndex = nextPegLetter.charCodeAt(0) - 65;
                const currentPeg = pegs[pegIndex];

                const ballRect = plinkoBall.getBoundingClientRect();
                const pegRect = currentPeg.getBoundingClientRect();

                const horizontalOffset =
                    (pegRect.left + pegRect.width / 2) -
                    (ballRect.left + ballRect.width / 2);

                const verticalOffset = pegRect.top - ballRect.bottom;

                currentPegIndex++;
                loop(horizontalOffset, verticalOffset, moveToNextPeg, startingX, startingY);
            } else {
                const landingBin = landingBins[binIndex];
                const ballRect = plinkoBall.getBoundingClientRect();
                const binRect = landingBin.getBoundingClientRect();

                const horizontalOffset = (binRect.left + binRect.width / 2) - (ballRect.left + ballRect.width / 2);

                const verticalOffset = binRect.bottom - ballRect.bottom - 5;

                loop(horizontalOffset, verticalOffset, (endX, endY) => {
                    const landedDigitElement = binDigits[binIndex];
                    const landedDigit = Number(landedDigitElement.textContent);
                    String(landedDigit);

                    enteredDigits += String(landedDigit);


                    updateEntry();

                    console.log(
                        `Ball landed on digit ${landedDigit} at bin index ${binIndex} and value of enteredDigits: ${enteredDigits}`
                    );

                    landedDigitElement.classList.add("highlight");

                    setTimeout(() => {
                        landedDigitElement.classList.remove("highlight");
                    }, 1000);

                },startingX, startingY);
            }
        }

        moveToNextPeg(0, 0);
    }
}

function loop(horizontalOffset, verticalOffset, onComplete, startingX, startingY) {
    let startTime = null;
    const duration = 500;
    function frame(timestamp) {
        if (startTime === null) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        plinkoBall.style.transform = `translate(${horizontalOffset * progress + startingX}px, ${verticalOffset * progress + startingY}px)`;
        if (progress < 1) {
            requestAnimationFrame(frame);
        }
        else if (progress === 1) {
            const endX = horizontalOffset + startingX;
            const endY = verticalOffset + startingY;
            onComplete(endX, endY);
        }
    }

    requestAnimationFrame(frame);
}

// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Event Functions
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

document.addEventListener("keydown", rightKeyPressed);
document.getElementById("next-digits-button").addEventListener("click", rightKeyPressed);
document.addEventListener("keydown", leftKeyPressed);
document.getElementById("previous-digits-button").addEventListener("click", leftKeyPressed);
ballDropButton.addEventListener("click", dropBall);
dropButton.addEventListener("click", dropBall);
document.addEventListener("keydown", dropBall);
backspaceButton.addEventListener("click", backspace);
document.addEventListener("keydown", (event) => {
    if (event.key === "Backspace") {
        backspace(event);
    }
});
submitButton.addEventListener("click", submitEntry);
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        submitEntry(event);
    }
});

// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+
// Execute Functions
// +-+-+-+-+-+-+-+--+-+-+-+-+-+-+-+-+

updateEntry();