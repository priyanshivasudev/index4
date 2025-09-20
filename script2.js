let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock" , "paper" , "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    msg.innerText = "draw";
};

const showWinner = (userWin , userChoice , compchoice) => {
    if (userWin){
        msg.innerText = `You win , ${userChoice} beats ${compchoice}`
        msg.style.backgroundColor = "green";
        userScore++;
        userScorePara.innerText = userScore;
    } else{
        msg.innerText = "loser";
        msg.style.backgroundColor = "red";
        compScore++;
        compScorePara.innertext = compScore;
    }
};

const playGame = (userChoice) => {
    const compchoice = genCompChoice();

    if (userChoice === compchoice){
        drawGame();
    }else {
        let userWin = true;
        if(userChoice === "rock") {
            userWin = compchoice === "paper" ? false : true;
        }else if(userChoice =="paper"){
            userWin = compchoice === "scissors" ? false : true;
        }else{
            userWin = compchoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice , compchoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
