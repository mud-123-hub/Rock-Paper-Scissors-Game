let userScore = 0;
let copScore = 0;

let userScorePara = document.querySelector(".score");
let copScorePara = document.querySelector(".copScore");
let updateSms = document.querySelector(".sms");

const choices = document.querySelectorAll(".choice");

const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        updateSms.innerHTML = `You Win! Your Choice (${userChoice}) Beats Comp Choice (${computerChoice})`;
        updateSms.style.backgroundColor = "green";
        updateSms.style.borderRadius = "10px";
    } else {
        copScore++;
        copScorePara.innerText = copScore;
        updateSms.innerHTML = `You Lose! Comp Choice (${computerChoice}) Beats Your Choice (${userChoice})`;
        updateSms.style.backgroundColor = "red";
        updateSms.style.borderRadius = "10px";
    }
};

const drawGame = () => {
    updateSms.innerHTML = `Game Draw! Play Again.`;
    updateSms.style.backgroundColor = "black";
};

const compChoice = () => {
    let options = ["rock", "paper", "scissors"];
    let index = Math.floor(Math.random() * 3);
    return options[index];
};

const playGame = (userChoice) => {
    const computerChoice = compChoice();

    if (userChoice === computerChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = computerChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = computerChoice === "scissors" ? false : true;
        } else if (userChoice === "scissors") {
            userWin = computerChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, computerChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
