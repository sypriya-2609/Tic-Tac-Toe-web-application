const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";

let gameActive = true;

let gameState = ["", "", "", "", "", "", "", "", ""];


const winningConditions = [

  [0,1,2],
  [3,4,5],
  [6,7,8],

  [0,3,6],
  [1,4,7],
  [2,5,8],

  [0,4,8],
  [2,4,6]

];


// Handle Cell Click

cells.forEach(cell => {

  cell.addEventListener("click", handleCellClick);

});


function handleCellClick(){

  const index = this.getAttribute("data-index");

  // Prevent overwrite
  if(gameState[index] !== "" || !gameActive){
    return;
  }

  gameState[index] = currentPlayer;

  this.textContent = currentPlayer;

  this.classList.add(currentPlayer.toLowerCase());

  checkWinner();

}


// Check Winner

function checkWinner(){

  let roundWon = false;

  for(let i = 0; i < winningConditions.length; i++){

    const condition = winningConditions[i];

    const a = gameState[condition[0]];
    const b = gameState[condition[1]];
    const c = gameState[condition[2]];

    if(a === "" || b === "" || c === ""){
      continue;
    }

    if(a === b && b === c){

      roundWon = true;

      break;
    }

  }

  // Winner

  if(roundWon){

    statusText.innerHTML = `
      🎉 Player ${currentPlayer} Wins!
    `;

    gameActive = false;

    return;
  }

  // Draw

  if(!gameState.includes("")){

    statusText.innerHTML = `
      🤝 Match Draw!
    `;

    gameActive = false;

    return;
  }

  // Change Player

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  statusText.innerHTML = `
    Player ${currentPlayer}'s Turn
  `;

}


// Restart Game

restartBtn.addEventListener("click", restartGame);


function restartGame(){

  currentPlayer = "X";

  gameActive = true;

  gameState = ["", "", "", "", "", "", "", "", ""];

  statusText.innerHTML = `
    Player X's Turn
  `;

  cells.forEach(cell => {

    cell.textContent = "";

    cell.classList.remove("x");
    cell.classList.remove("o");

  });

}