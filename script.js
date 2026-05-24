let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelectorAll(".btn-reset");
let turnO = true;

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

let turnStatus = document.querySelector(".status-msg");
let scoreX = document.querySelector("#score-x");
let scoreO = document.querySelector("#score-o");
let scoreD = document.querySelector("#score-d");
let reset = document.querySelector("#reset");
let oDot = document.querySelector(".o-dot");
let xDot = document.querySelector(".x-dot");
let oTurn = document.querySelector("#turn-o");
let xTurn = document.querySelector("#turn-x");

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("button clicked");

    if (turnO) {
      box.innerText = "O";
      turnO = false;
      turnStatus.innerText = "Player X's Turn";
      oDot.classList.add("oDot-placed");
      xTurn.style.color = "rgba(255, 255, 255, 0.2)";
      xDot.classList.remove("xDot-placed");
      oTurn.style.color = "rgba(240, 8, 8, 0.2)";
    } else {
      box.innerText = "X";
      turnO = true;
      turnStatus.innerText = "Player O's Turn";
      xDot.classList.add("xDot-placed");
      oTurn.style.color = "rgba(255, 255, 255, 0.2)";
      oDot.classList.remove("oDot-placed");
      xTurn.style.color = "rgba(240, 8, 8, 0.2)";
    }
    box.disabled = true;
    let winner = checkWinner();
    if (winner === "O") {
      disableAllButtons();
      scoreO.innerText = parseInt(scoreO.innerText, 10) + 1;
      setTimeout(() => {
        resetGameBoard();
        enableButtons();
      }, 1000);
      return;
    }
    if (winner === "X") {
      disableAllButtons();
      scoreX.innerText = parseInt(scoreX.innerText, 10) + 1;
      setTimeout(() => {
        resetGameBoard();
        enableButtons();
      }, 1000);
      return;
    }
    handleDraw();
  });
});

const checkWinner = () => {
  console.log("checking WINNER");
  for (pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        if (pos1Val === "O") {
          boxes[pattern[0]].innerText = "WIN";
          boxes[pattern[0]].style.color = "#2ecc71";
          boxes[pattern[1]].innerText = "WIN";
          boxes[pattern[1]].style.color = "#2ecc71";
          boxes[pattern[2]].innerText = "WIN";
          boxes[pattern[2]].style.color = "#2ecc71";
        } else {
          boxes[pattern[0]].innerText = "WIN";
          boxes[pattern[0]].style.color = "#a78bfa";
          boxes[pattern[1]].innerText = "WIN";
          boxes[pattern[1]].style.color = "#a78bfa";
          boxes[pattern[2]].innerText = "WIN";
          boxes[pattern[2]].style.color = "#a78bfa";
        }
        return pos1Val;
      }
    }
  }
};

resetGameBoard = () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.style.color = "";
  });
  console.log("Game Board Reset");
};

enableButtons = () => {
  console.log("Enabling Buttons");
  boxes.forEach((box) => {
    box.disabled = false;
  });
};

disableAllButtons = () => {
  console.log("Disabled All Buttons");
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

handleDraw = () => {
  console.log("checking for draw");
  let count = 0;
  boxes.forEach((box) => {
    if (box.innerText === "X" || box.innerText === "O") count++;
  });

  // 1. Check if all boxes are full
  if (count === 9) {
    // 2. ONLY declare a draw if checkWin returns false
    if (!checkWinner()) {
      console.log("DRAWING the match");
      setTimeout(() => {
        resetGameBoard();
        enableButtons();
      }, 1000);
      scoreD.innerText = parseInt(scoreD.innerText, 10) + 1;
    }
  }
};

reset.addEventListener("click", () => {
  enableButtons();
  scoreX.innerText = "0";
  scoreO.innerText = "0";
  scoreD.innerText = "0";
  resetGameBoard();
});
