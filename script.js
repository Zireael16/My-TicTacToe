let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let turnO = false;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener('click', () => {
        if(turnO) {
            box.innerHTML = ' <button class="box"><b> O </b></button>';
            box.style.backgroundColor = '#E6D5A3';
            turnO = false;
            box.disabled = true;
            checkWinner();
        } else {
            box.innerHTML = '<button class="box"><b> X </b></button>';
            box.style.backgroundColor = '#9BE9D8';
            turnO = true;
            box.disabled = true;
            checkWinner();
        }
    });
});

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerHTML= '';
        box.style.backgroundColor = 'white';
        }
};

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};

const checkWinner = () => {
    let hasWin = false;
    for(let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        
        if(pos1Val !== "" && pos2Val != "" && pos3Val != "" 
            && pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log(`congrations ${pos1Val} wins`);
                hasWin = true;
                disableBoxes();
                let winHeading = document.createElement("h1");
                winHeading.innerHTML = `<h1 id="win"><i><b> ${pos1Val} WINS </b></i></h1>`;
                document.querySelector(".messageContainer").append(winHeading);
                return;
        }
    }

    if(!hasWin) {
        const isDraw = [...boxes].every((box) => box.innerText !== ""); //checks if all boxes are filled
        if (isDraw) {
            console.log("Draw");
            let drawHeading = document.createElement("h1");
            drawHeading.innerHTML = `<h1 id="draw"><i><b>DRAW</b></i></h1>`;
            document.querySelector(".messageContainer").append(drawHeading);
        }
    }
};

const resetGame =() => {
    turnO= false;

    enableBoxes();
    document.querySelector(".messageContainer").innerHTML = '';

};


reset.addEventListener('click', resetGame);

