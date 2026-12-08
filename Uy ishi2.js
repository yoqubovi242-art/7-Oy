const words = [
  { word: "apple", hint: "Meva nomi (olma)" },
  { word: "browser", hint: "Internetga kirish dasturi" },
  { word: "keyboard", hint: "Yozish uchun qurilma (klaviatura)" },
  { word: "school", hint: "O'qiydigan joy (maktab)" },
  { word: "button", hint: "Bosiladigan narsa (tugma)" },
  { word: "window", hint: "Deraza" }
];

let i = 0;
let score = 0;
let timeLeft = 8;
let timerId;

const gameEl = document.getElementById("game");
const wordEl = document.getElementById("word");
const hintEl = document.getElementById("hint");
const timerEl = document.getElementById("timer");
const inputEl = document.getElementById("answerInput");
const btnEl = document.getElementById("submitBtn");
const resultEl = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");

function showWord() {
 
  clearInterval(timerId);

 
  if (i === words.length) {
    gameEl.style.display = "none";
    resultEl.textContent = "Natija: " + score + " / " + words.length;
    restartBtn.style.display = "inline";
    return;
  }

  wordEl.textContent = words[i].word;
  hintEl.textContent = words[i].hint;
  inputEl.value = "";
  inputEl.focus();

  timeLeft = 8;
  timerEl.textContent = timeLeft;
  timerEl.style.color = "black";

  timerId = setInterval(function () {
    timeLeft--;
    timerEl.textContent = timeLeft;

    
    if (timeLeft <= 3) {
      timerEl.style.color = "red";
    }

  
    if (timeLeft === 0) {
      i++;
      showWord();
    }
  }, 1000);
}

function checkAnswer() {
  const answer = inputEl.value.trim().toLowerCase();


  if (answer === words[i].word) {
    score++;
    i++;
    showWord();
  }
}

btnEl.addEventListener("click", checkAnswer);


inputEl.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    checkAnswer();
  }
});

restartBtn.addEventListener("click", function () {
  i = 0;
  score = 0;
  resultEl.textContent = "";
  restartBtn.style.display = "none";
  gameEl.style.display = "block";
  showWord();
});

showWord();