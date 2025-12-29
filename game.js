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

      if (winner == "h") div.textContent = (`You win! ${humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)} beats ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)}`);
      else if (winner == "c") div.textContent = (`You lose! ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)} beats ${humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)}`);
      else div.textContent = (`It's a draw! Both you and computer picked ${computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1)}`);

      if (winner == "h") humanScore++;
      else if (winner == "c") computerScore++;

      var score = document.createTextNode(`Score: You: ${humanScore}, Computer: ${computerScore}`);
      var won = document.createTextNode("");
      if (humanScore == 5 || computerScore == 5) won.textContent = "Game over" + (winner == "h" ? "you win" : "computer wins");
      div.appendChild(score);
      div.appendChild(won);

    }

    const rock = document.createElement("button");
    rock.textContent = "ROCK";
    const paper = document.createElement("button");
    paper.textContent = "PAPER";
    const scissors = document.createElement("button");
    scissors.textContent = "SCISSORS";

    rock.addEventListener('click', (event) => playRound("rock", getComputerChoice()));
    paper.addEventListener('click', (event) => playRound("paper", getComputerChoice()));
    scissors.addEventListener('click', (event) => playRound("scissors", getComputerChoice()));

    document.body.appendChild(rock);
    document.body.appendChild(paper);
    document.body.appendChild(scissors);
    
    const div = document.createElement("div");
    document.body.appendChild(div);
    
    


}


playGame();
