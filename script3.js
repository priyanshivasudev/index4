let input = document.querySelector("input");
let button = document.querySelector("#btn1");
let high = document.querySelector(".high");
let low = document.querySelector(".low");
let correct = document.querySelector(".correct");
let trial = document.querySelector(".trial");
let btn2 = document.querySelector("#btn2");
let gameover = document.querySelector(".gameover");
let answer = document.querySelector(".answer");

high.classList.add("hide");
low.classList.add("hide");
correct.classList.add("hide");
trial.classList.remove("hide");
gameover.classList.add("hide");
answer.classList.add("hide");
let maxnum = 10;

let compnum = Math.floor(Math.random() * 101);
console.log(compnum);

button.addEventListener("click", () => {
  const guess = Number(input.value);  // now reads user input on click
  playgame(guess);
});


const playgame = (guess) => {
  if (guess > compnum){
    high.classList.remove("hide");
    low.classList.add("hide");
    correct.classList.add("hide");
    console.log("higher");
    maxnum--;
    trial.classList.remove("hide");
    trial.innerText = `you have ${maxnum} trials left`;
    maxtrial();
  } else if (guess < compnum){
    low.classList.remove("hide");
    high.classList.add("hide");
    correct.classList.add("hide");
    console.log("lower");
    maxnum--;
    trial.classList.remove("hide");
    trial.innerText = `you have ${maxnum} trials left`;
    maxtrial();
  } else {
    correct.classList.remove("hide");
    low.classList.add("hide");
    high.classList.add("hide");
    trial.classList.add("hide");
    console.log("correct");
    maxtrial();
  }
};

const playagain = () => {
  compnum = Math.floor(Math.random() * 101);
  input.value = "";
  maxnum = 10;
  low.classList.add("hide");
  correct.classList.add("hide");
  high.classList.add("hide");
  trial.innerText = `you have ${maxnum} trials left`;
  button.disabled = false;
  input.disabled = false;
  gameover.classList.add("hide");
  answer.classList.add("hide");
};

const maxtrial = () => {
  if(maxnum <= 0){
    gameover.classList.remove("hide");
    low.classList.add("hide");
    high.classList.add("hide");
    correct.classList.add("hide");
    button.disabled = true;
    input.disabled = true;
    answer.classList.remove("hide");
    answer.innerText = `the correct number was ${compnum}`;
  }
};

btn2.addEventListener("click",playagain);