//console.log('Helo Word');
function getComputerChoice() {
    let numero = Math.random();
    let choise = 'rock'
    if(numero > 0.33 && numero <= 0.66 ){
        choise = 'paper';
    } else if (numero > 0.66 ) {
        choise = 'scissors';
    }
    console.log('the computer choised was '.concat(choise));
    return choise;
}
function getHumanChoice(){
    let human = prompt('pleace choose one option paper or rock or scissors');
    console.log('the human choised was '.concat(human));
    return human.toLowerCase();
}
function playRound(humanChoice,computerChoice) {
    //play game here

    if (humanChoice == computerChoice){
        return "draw";
    } else if (humanChoice == "rock" && computerChoice == "paper"){
        return "computerwin";
    } else if (humanChoice == "rock" && computerChoice == "scissors"){
        return "humanwin";
    }else if (humanChoice == "paper" && computerChoice == "rock"){
        return "humanwin";
    } else if (humanChoice == "paper" && computerChoice == "scissors"){
        return "computerwin";
    } else if (humanChoice == "scissors" && computerChoice == "rock"){
        return "computerwin";
    } else if (humanChoice == "scissors" && computerChoice == "paper"){
        return "humanwin";
    }  else if (humanChoice == "paper" && computerChoice == "paper"){
        return "same";
    } else if (humanChoice == "scissors" && computerChoice == "scissors"){
        return "same";
    } else if (humanChoice == "rock" && computerChoice == "rock"){
        return "humanwin";
    }
}
let count = 0;
let humanScore = 0;
let computerScore = 0;
let empate = 0;
function playGame(playerSelect){
  
    //play until reached number of rounds
   //while (count < rounds){
        const player = playerSelect.toLowerCase();
        //= getHumanChoice();
        console.log('Selecionastes : ',player);
        const computer = getComputerChoice();
        let winner = playRound(player, computer);
        console.log('Variable winner ', winner);    
        if (winner == "humanwin"){
            humanScore++;
        }
        else if (winner == 'computerwin') {
            computerScore++;
        } else {
            empate ++;
        }
        console.log(`Human score: ${humanScore}`);
        console.log(`Computer score: ${computerScore}`);
        if (empate > 0 ) console.log('Same choiced  '.concat(empate));
        count++;
    // }

    if (humanScore > computerScore){
        console.log("Human win! Congrats!");
    } else if (humanScore == computerScore)
    {
        console.log("It's a draw! Let's play again.");
    }
    else {
        console.log("Computer wins! Better luck next time.");
    }
    const result = document.querySelector('#results');
    paragraph = document.createElement('p');
    paragraph.textContent = 'your choise ' + player.toUpperCase() + ' yomputer Choise ' + computer.toUpperCase();;
    console.log('Soy la frase ',paragraph.textContent);
    result.appendChild(paragraph);
    let mScoreHuman = document.getElementById('human');
    let mScoreComp = document.getElementById('comp');
    mScoreHuman.textContent = 'HUMANO ' + humanScore;
    mScoreComp.textContent = 'MAQUINA ' + computerScore;
    const win = document.getElementById('winner');
    if (humanScore >= 5 ) {
       win.textContent = 'HUMANO CAMPEON';
       humanScore = 0;
       computerScore = 0;
       empate = 0;
    } else if (computerScore >= 5 ){
        win.textContent = 'MAQUINA CAMPEON';
        humanScore = 0;
       computerScore = 0;
       empate = 0;
    }
}

//const numRounds = 5;
//playGame(numRounds);
//playGame();

const botones = document.querySelectorAll('.boton-jugada');
botones.forEach((boton)=>{
    boton.addEventListener('click',(e)=>{
        e.preventDefault();
        const selection = boton.textContent;
        playGame(selection);
    });
});