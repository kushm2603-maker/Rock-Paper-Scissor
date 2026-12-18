let string = ["rock", "paper", "scissors"];
let yourScore = 0;
let computerScore = 0;
function rockb() {
    let computerChoice = string[Math.floor(Math.random() * string.length)];
    if(computerChoice === "rock") {
         document.getElementById("result").textContent = "Draw!";
    }
    else if(computerChoice === "paper") {
        document.getElementById("result").textContent = "You lose!";
        computerScore++;
        document.getElementById("score2").textContent = "Computer Score: " + computerScore;
    }
    else if(computerChoice === "scissors") {
        document.getElementById("result").textContent = "You win!";
        yourScore++;
        document.getElementById("score").textContent = "Your Score: " + yourScore;
    }
}
function paperb() {
    let computerChoice = string[Math.floor(Math.random() * string.length)];
    if(computerChoice === "rock") {
         document.getElementById("result").textContent = "You win!";
         yourScore++;
         document.getElementById("score").textContent = "Your Score: " + yourScore;
    }
    else if(computerChoice === "paper") {
        document.getElementById("result").textContent = "Draw!";
    }
    else if(computerChoice === "scissors") {
        document.getElementById("result").textContent = "You lose!";
        computerScore++;
        document.getElementById("score2").textContent = "Computer Score: " + computerScore;
    }
}
function scissorsb() {
    let computerChoice = string[Math.floor(Math.random() * string.length)];
    if(computerChoice === "rock") {
         document.getElementById("result").textContent = "You lose!";
            computerScore++;
            document.getElementById("score2").textContent = "Computer Score: " + computerScore;
    }
    else if(computerChoice === "paper") {
        document.getElementById("result").textContent = "You win!";
        yourScore++;
        document.getElementById("score").textContent = "Your Score: " + yourScore;
    }
    else if(computerChoice === "scissors") {
        document.getElementById("result").textContent = "Draw!";
    }
}

document.getElementById("rock").addEventListener("click", rockb);
document.getElementById("paper").addEventListener("click", paperb);
document.getElementById("scissors").addEventListener("click", scissorsb);