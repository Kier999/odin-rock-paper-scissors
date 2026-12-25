
// Game variables
let humanScore = 0;
let computerScore = 0;

const winningScore = 5;
const choices = ["rock", "paper", "scissors"];

const icons = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

// HTML elements
const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");
const playerChoiceDisplay = document.querySelector("#player-choice");
const computerChoiceDisplay = document.querySelector("#computer-choice");
const resultDisplay = document.querySelector("#result");
const roundInfo = document.querySelector("#round-info");
const choiceButtons = document.querySelectorAll(".choice");
const restartButton = document.querySelector("#restart");

// Generate a random computer choice
function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

// Capitalize the first letter
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// Play one round
function playRound(humanChoice, computerChoice) {

    if (humanScore >= winningScore || computerScore >= winningScore) {
        return;
    }

    playerChoiceDisplay.textContent = icons[humanChoice];
    computerChoiceDisplay.textContent = icons[computerChoice];

    if (humanChoice === computerChoice) {
        resultDisplay.textContent = "It's a tie!";
        roundInfo.textContent = "Both players chose " + humanChoice + ".";
    }

    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        resultDisplay.textContent = "You win this round!";
        roundInfo.textContent =
            capitalize(humanChoice) + " beats " + computerChoice + ".";
    }

    else {
        computerScore++;
        resultDisplay.textContent = "Computer wins this round!";
        roundInfo.textContent =
            capitalize(computerChoice) + " beats " + humanChoice + ".";
    }

    updateScore();
    checkWinner();
}

// Update the scoreboard
function updateScore() {
    playerScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;
}

// Check if someone has reached five points
function checkWinner() {

    if (humanScore === winningScore) {
        resultDisplay.textContent = "🏆 You won the game!";
        roundInfo.textContent = "Congratulations! You reached 5 points.";
        endGame();
    }

    else if (computerScore === winningScore) {
        resultDisplay.textContent = "Computer won the game!";
        roundInfo.textContent = "Better luck next time!";
        endGame();
    }
}

// Disable the choice buttons when the game ends
function endGame() {
    choiceButtons.forEach(button => {
        button.disabled = true;
    });
}

// Reset the game
function restartGame() {
    humanScore = 0;
    computerScore = 0;

    updateScore();

    playerChoiceDisplay.textContent = "❔";
    computerChoiceDisplay.textContent = "❔";

    resultDisplay.textContent = "Choose your move!";
    roundInfo.textContent = "First to 5 points wins the game.";

    choiceButtons.forEach(button => {
        button.disabled = false;
    });
}

// Listen for player choices
choiceButtons.forEach(button => {
    button.addEventListener("click", () => {
        const humanChoice = button.dataset.choice;
        const computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);
    });
});

// Listen for restart button clicks
restartButton.addEventListener("click", restartGame);