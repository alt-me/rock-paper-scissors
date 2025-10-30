function getComputerChoice()
{
    const choice = Math.floor((Math.random() * 10)) % 3;
    if (choice == 0) return "rock";
    if (choice == 1) return "paper";
    if (choice == 2) return "scissors";
}

function getHumanChoice()
{
    const choice = prompt("Enter your choice");
    return choice;
}



function playGame()
{
    let humanScore = 0, computerScore = 0;
    function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let winner = "";
    if (humanChoice == "rock" && computerChoice == "scissors") winner = "h";
    else if (humanChoice == "scissors" && computerChoice == "rock") winner = "c";
    else if (humanChoice == "paper" && computerChoice == "rock") winner = "h";
    else if (humanChoice == "rock" && computerChoice == "paper") winner = "c";
    else if (humanChoice == "scissors" && computerChoice == "paper") winner = "h";
    else if (humanChoice == "paper" && computerChoice == "scissors") winner = "c";
    else winner = "d";

    if (winner == "h") console.log(`You win! ${humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)} beats ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)}`);
    else if (winner == "c") console.log(`You lose! ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)} beats ${humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)}`);
    else console.log(`It's a draw! Both you and computer picked ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)}`);

    if (winner == "h") humanScore++;
    else if (winner == "c") computerScore++;
    }

    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);

    if (humanScore > computerScore) console.log(`You won! Score: ${humanScore} - ${computerScore} in your favour`);
    else if (humanScore < computerScore) console.log(`You lose! Score: ${computerScore} - ${humanScore} against your favour`);
    else console.log(`The game is a draw! Score: ${computerScore} - ${humanScore}`);

}


playGame();
