const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");

let gameRunning = true;

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

const human = "X";

const ai = "O";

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

statusText.textContent = "YOUR TURN";

/* Human Click */

function cellClicked(){

    const index = this.getAttribute("data-index");

    if(board[index] !== "" || !gameRunning){
        return;
    }

    makeMove(index, human);

    if(gameRunning){

        statusText.textContent = "AI THINKING...";

        setTimeout(aiMove, 700);
    }
}

/* Make Move */

function makeMove(index, player){

    board[index] = player;

    cells[index].textContent = player;

    if(player === human){

        cells[index].classList.add("x");
    }
    else{

        cells[index].classList.add("o");
    }

    checkWinner(player);
}

/* AI Move */

function aiMove(){

    let emptyCells = [];

    for(let i = 0; i < board.length; i++){

        if(board[i] === ""){

            emptyCells.push(i);
        }
    }

    if(emptyCells.length === 0){
        return;
    }

    let randomIndex = Math.floor(Math.random() * emptyCells.length);

    let move = emptyCells[randomIndex];

    makeMove(move, ai);

    if(gameRunning){

        statusText.textContent = "YOUR TURN";
    }
}

/* Check Winner */

function checkWinner(player){

    let won = false;

    for(let i = 0; i < winPatterns.length; i++){

        const condition = winPatterns[i];

        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        if(a === "" || b === "" || c === ""){
            continue;
        }

        if(a === b && b === c){

            won = true;
            break;
        }
    }

    if(won){

        if(player === human){

            statusText.textContent = "YOU WIN!";
        }
        else{

            statusText.textContent = "AI WINS!";
        }

        gameRunning = false;

        return;
    }

    if(!board.includes("")){

        statusText.textContent = "MATCH DRAW";

        gameRunning = false;
    }
}

/* Restart Game */

function restartGame(){

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    gameRunning = true;

    statusText.textContent = "YOUR TURN";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x");

        cell.classList.remove("o");
    });
}

/* Event Listeners */

cells.forEach(cell => {

    cell.addEventListener("click", cellClicked);
});

restartBtn.addEventListener("click", restartGame);