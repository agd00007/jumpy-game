const startBtn = document.querySelector('.start');
const optionsBtn = document.querySelector('.options');
const closeBtn = document.querySelector('.close');
const firstButtonBtn = document.querySelector('.first-button');
const secondButtonBtn = document.querySelector('.second-button');
const thirdButtonBtn = document.querySelector('.third-button');
const retryButtonBtn=document.querySelector(".resart")
const menuButtonBtn=document.querySelector(".menu")
const secondContainer = document.querySelector(".second-container");


const modal = document.querySelector(".modal");
const starsText = document.querySelector(".stars");
const mainContainer = document.querySelector(".main-container");
const gameCanvas = document.querySelector(".gameCanvas");





startBtn.addEventListener("click", () => {
    setDifficulty();

    mainContainer.classList.add("none");
    secondContainer.classList.add("none");
    gameCanvas.classList.remove("none");

    resetGame();

    
    timerRunning = true;
    timer = 20;

    const timerInterval = setInterval(() => {
        if (timerRunning) {
            timer--;

            if (timer <= 0) {
                timerRunning = false;
                clearInterval(timerInterval);
                endGame();
            }
        }
    }, 1000);
});


optionsBtn.addEventListener("click", () => {
    secondContainer.classList.remove("none");
});


closeBtn.addEventListener("click", () => {

    setDifficulty()

    secondContainer.classList.add("none");
});


firstButtonBtn.addEventListener("click", () => {
    localStorage.setItem("difficulty", "easy");
    startBtn.click()
});

secondButtonBtn.addEventListener("click", () => {
    localStorage.setItem("difficulty", "medium");
    startBtn.click()
  
});

thirdButtonBtn.addEventListener("click", () => {
    localStorage.setItem("difficulty", "hard");
    startBtn.click()
});


retryButtonBtn.addEventListener("click", resetGame);

menuButtonBtn.addEventListener("click", () => {
    gameCanvas.classList.add("none");
    modal.classList.add("none");
    mainContainer.classList.remove("none");
});

