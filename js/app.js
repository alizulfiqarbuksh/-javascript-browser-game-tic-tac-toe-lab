/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];


/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;
let tie;


/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll('.sqr');

const messageEl = document.querySelector('#message');

const area = document.querySelector('.board');

const resetBtnEl = document.querySelector('#reset');

/*-------------------------------- Functions --------------------------------*/
const init = () => {
  board = ["", "", "", "", "", "", "", "", ""];
  turn = "X";
  winner = false;
  tie = false;
  render();
};  

const updateBoard = () => {
  for (let i = 0; i < board.length; i++) {
    squareEls[i].textContent = board[i]
  };
};

const updateMessage = () => {
  if (winner === false && tie === false) {
    messageEl.textContent = `It is ${turn}'s turn`;
  }
  else if (winner === false && tie === true) {
    messageEl.textContent = `It is a tie`;
  }
  else {
    messageEl.textContent = `congratulations ${turn} won`;
  }
};

const placePiece = (index) => {
  board[index] = turn;
};

const checkForWinner = () => {
  winningCombos.forEach((outCome) => {
    let a = board[outCome[0]];
    let b = board[outCome[1]];
    let c = board[outCome[2]];
    
    if (a !== "" && a === b && a === c) {
      winner = true;
    }
  });
};

const checkForTie = () => {
  if (winner === true) {
    return;
  }
  else {
    if(board.includes("")) {
      tie = false
    }
    else{
      tie = true;
    }
  }
};

const switchPlayerTurn = () => {
if (winner === true) {
  return;
}
else if (turn === 'X') {
  turn = "O";
}
else{
  turn = "X";
}
};

const handleClick = (event) => {
  squareIndex = event;

  if (board[squareIndex] === "X" || board[squareIndex] === "O") {
    return;
  }
  else if (winner === true) {
    return;
  }

  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();

};

const render = () => {
  updateBoard();
  updateMessage();
};


/*----------------------------- Event Listeners -----------------------------*/
document.addEventListener('DOMContentLoaded', init);
area.addEventListener('click', (event) => {
  if (event.target.classList.contains('sqr')) {
    handleClick(event.target.id);
  }
});

resetBtnEl.addEventListener('click', init);

