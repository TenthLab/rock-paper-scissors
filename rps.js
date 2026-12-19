const choices = ["rock", "paper", "scissors"];
const winningScore = 5;
const humanScoreDisplay = document.querySelector("#human-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const resultDisplay = document.querySelector("#result");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.querySelector("#reset");

let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    resultDisplay.textContent = `You both chose ${humanChoice}. It's a tie!`;
    return;
  }

  const humanWins =
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper");
  const roundWinner = humanWins ? humanChoice : computerChoice;
  const roundLoser = humanWins ? computerChoice : humanChoice;
  
  if (humanWins) humanScore += 1;
  else computerScore += 1;
  
  updateScore();
  resultDisplay.textContent = `${capitalize(roundWinner)} beats ${roundLoser}. ${humanWins ? "You win this round!" : "Computer wins this round."
  }`;

  if (humanScore === winningScore || computerScore === winningScore) {
  resultDisplay.textContent += humanWins
    ? " You win the game!"
    : " Computer wins the game.";

  choiceButtons.forEach((button) => (button.disabled = true));
  resetButton.hidden = false;
}
}


function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1);
}

function updateScore() {
  humanScoreDisplay.textContent = humanScore;
  computerScoreDisplay.textContent = computerScore;
}

function resetGame() {
  humanScore = 0;
  computerScore = 0;

  updateScore();

  resultDisplay.textContent = "Choose a hand to start.";

  choiceButtons.forEach((button) => (button.disabled = false));
  resetButton.hidden = true;
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () =>
    playRound(button.dataset.choice, getComputerChoice()),
  );
});

resetButton.addEventListener("click", resetGame);