let userScore = 0;
let compScore = 0;

let totalRounds = 0;
let currentRound = 0;
let gameStarted = false;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const clickSound = new Audio("sounds/click.wav");
const winSound = new Audio("sounds/win.wav");
const drawSound = new Audio("sounds/draw.wav");
const loseSound = new Audio("sounds/lose.mp3");
const startSound = new Audio("sounds/start.mp3");

const startBtn = document.querySelector("#start-btn");
const roundDisplay = document.querySelector("#round-display");

startBtn.addEventListener("click", () => {
    totalRounds = Number(document.querySelector("#rounds").value);

    if (totalRounds < 1) {
        alert("Please enter a valid number of rounds");
        return;
    }
    startSound.currentTime = 0;
    startSound.play();

    document.body.classList.remove("win");
    document.body.classList.remove("lose");
    document.body.classList.remove("draw");

    userScore = 0;
    compScore = 0;
    currentRound = 0;

    userScorePara.innerText = 0;
    compScorePara.innerText = 0;

    gameStarted = true;

    roundDisplay.innerText = `Round: 0 / ${totalRounds}`;
    msg.innerText = "Game Started! Choose your move.";
    msg.style.backgroundColor = "#081b31";
});

const genCompChoice = () => {
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () => {
    msg.innerText = "Game was Draw!"
};

const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `Your ${userChoice} beats ${compChoice}`;
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `${compChoice} beats your ${userChoice}`;
        
    }
};

const playGame = (userChoice) => {
     if (!gameStarted) {
        msg.innerText = "Click Start Game first!";
        msg.style.backgroundColor = "#2e77ca";
        return;
    }

    currentRound++;

    roundDisplay.innerText =`Round: ${currentRound} / ${totalRounds}`;

    const compChoice = genCompChoice();

    if(userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }

    if (currentRound === totalRounds) {
        gameStarted = false;
        
        setTimeout(() => {

            if (userScore > compScore) {
                msg.innerText = "🎉 You won the match!";
                msg.style.backgroundColor = "green";
                winSound.play();
                document.body.classList.add("win");
            }
            else if (compScore > userScore) {
                msg.innerText = "😢 Computer won the match!";
                msg.style.backgroundColor = "red";
                loseSound.play();
                document.body.classList.add("lose");
            }
            else {
                msg.innerText = "🤝 Match Draw!";
                msg.style.backgroundColor = "rgb(101, 101, 14)";
                drawSound.play();
                document.body.classList.add("draw");
            }
        }, 2000);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {

        if(gameStarted)
        {
            clickSound.currentTime = 0;
            clickSound.play();
        }
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});