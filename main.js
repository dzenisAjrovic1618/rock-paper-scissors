function getComputerChoice()
{
let n = Math.random();
if(n < 1/3)
{
    n = "rock";
}
else if(n <= 2/3)
{
    n = "paper";
}
else
{
    n = "scissors";
}
return n;
}


const ICONS = 
{
  rock: "rock.png",
  paper: "paper.png",
  scissors: "scissors.png"
};

function showComputerChoice(comChoice) {
    
    const img = document.getElementById("computerImg");
    const txt = document.getElementById("computerText");
    img.src = ICONS[comChoice];
    img.alt = comChoice;
    txt.textContent = `Computer chose: ${comChoice}`;
}

let playerScore = 0
let computerScore = 0
    function playGame()
    {
        function checkWinner() 
        {
            if (playerScore === 5 || computerScore === 5) 
            {
                let finalMsg = document.getElementById("playerText");
                if (playerScore === 5) 
                    {
                    finalMsg.textContent = "You won the game!";
                    } 
                    else 
                    {
                    finalMsg.textContent = "Computer won the game!";
                    }
                // deactivate buttons
                document.querySelector(".btnRock").disabled = true;
                document.querySelector(".btnPaper").disabled = true;
                document.querySelector(".btnScissors").disabled = true;
            }
        }
            //  after pressing "play", shows three options: Rock, Paper, Scissors
            const containerButtons = document.querySelector(".choose");
            const btn = document.querySelector("button")
            btn.addEventListener("click",()=>{
                    
                    btn.style.display = "none";
        
                    const rockBtn = document.createElement("button");
                    rockBtn.className = "btnRock";
                    rockBtn.textContent = "Rock";
        
                    const paperBtn = document.createElement("button");
                    paperBtn.className = "btnPaper";
                    paperBtn.textContent = "Paper";
        
                    const scissorsBtn = document.createElement("button");
                    scissorsBtn.className = "btnScissors";
                    scissorsBtn.textContent = "Scissors";
        
                    containerButtons.appendChild(rockBtn);
                    containerButtons.appendChild(paperBtn);
                    containerButtons.appendChild(scissorsBtn);
                    const choices =
                    {
                        rock: "rock",
                        paper: "paper",
                        scissors: "scissors"
                    }
                        function updatePoints()
                        {
                            document.getElementById("playerScore").textContent = "Player: " + playerScore;
                            document.getElementById("computerScore").textContent = "Computer: " + computerScore;
                        }
                    
                        rockBtn.addEventListener("click",() => {
                            const comChoice = getComputerChoice();
                            let pText = document.querySelector("#playerText");
                            if(choices.rock == comChoice)
                                {
                                    pText.textContent = "Tie!";
                                }
                                if(choices.rock != comChoice)
                            {
                                if(comChoice == choices.paper)
                                {
                                    pText.textContent = "You lose!";
                                    computerScore++;
                                }
                                if(comChoice == choices.scissors)
                                {
                                    pText.textContent = "You win!";
                                    playerScore++;
                                }
                            }
                            showComputerChoice(comChoice);
                            updatePoints();
                        })
                    
                        paperBtn.addEventListener("click",() => {
                            let pText = document.querySelector("#playerText");
                            const comChoice = getComputerChoice();
                        
                            if(choices.paper == comChoice)
                            {
                                pText.textContent = "Tie!";
                            }
                            if(choices.paper != comChoice)
                            {
                                if(comChoice == choices.scissors)
                                {
                                    pText.textContent = "You lose!";
                                    computerScore++;
                                }
                                if(comChoice == choices.rock)
                                {
                                    pText.textContent = "You win!";
                                    playerScore++;
                                }
                            }
                            showComputerChoice(comChoice);
                            updatePoints();
                        })
                    
                        scissorsBtn.addEventListener("click",() => {
                            let pText = document.querySelector("#playerText");
                            const comChoice = getComputerChoice();
                        
                        
                            if(choices.scissors == comChoice)
                                {
                                    pText.textContent = "Tie!";
                                }
                            if(choices.scissors != comChoice)
                                {
                                if(comChoice == choices.rock)
                                    {
                                        pText.textContent = "You lose!";
                                        computerScore++;
                                    }
                                if(comChoice == choices.paper)
                                    {
                                        pText.textContent = "You win!";
                                        playerScore++;
                                    }
                                }
                            showComputerChoice(comChoice);
                            checkWinner(); // funktioniert nicht
                            updatePoints();
                        })
                    })
                }
                playGame();
