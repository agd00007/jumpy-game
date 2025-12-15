const canvas = document.querySelector(".gameCanvas");
const ctx = canvas.getContext("2d");


// Canvas size
canvas.width = 1000;
canvas.height = 600;

// Mario position
let marioX = 20;
let marioY = 400;
let marioWidth = 120;
let marioHeight = 180;
let marioSpeed=2



//stars position
const stars = [
    { x: 90,  y: 240, w: 70, h: 70, visible: true },
    { x: 150, y: 390, w: 70, h: 70, visible: true },
    { x: 240, y: 200, w: 70, h: 70, visible: true },
    { x: 720, y: 140, w: 70, h: 70, visible: true },
    { x: 400, y: 400, w: 70, h: 70, visible: true },
    { x: 500, y: 180, w: 70, h: 70, visible: true },
    { x: 600, y: 300, w: 70, h: 70, visible: true },
    { x: 330, y: 260, w: 70, h: 70, visible: true },
    { x: 800, y: 330, w: 70, h: 70, visible: true },
    { x: 700, y: 440, w: 70, h: 70, visible: true }
];




// Keyboard flags
let rightPressed = false;
let leftPressed = false;
let upPressed = false;
let downPressed = false;

// Jump variables
let isJumping = false;
let jumpVelocityY = -1;
let jumpStrength = -18;
let gravity = 0.8;
let ground = 400;

// Score
let crashes = 0;

// Avoid double counting
let controlCollision = false;
let controlCollision2 = false;
let controlJump = false;
let controlJump2 = false;

// Collision margins
let margin = 10;
let marginHeight = 10;

//timer

let timer=20;
let timerRunning=true

//controles
let controlInverted=false

//difficulty

let fenceSpeedDifficulty = 1;

// Difficulty
let difficulty = localStorage.getItem("difficulty") || "easy";

// Load images
const backgroundImg = new Image();
backgroundImg.src = "./assets/menu.avif";

const mario = new Image();
mario.src = "./assets/Mario.png";

const star = new Image();
star.src = "./assets/star.png";



// Draw functions
function drawBackground() {
    ctx.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height);
}

function drawMario() {
    ctx.drawImage(mario, marioX, marioY, marioWidth, marioHeight);
}


function drawScore() {
    ctx.font = "20px Arial";
    ctx.fillStyle = "red";
    ctx.fillText("Score: " + crashes, 10, 30);
}


function drawStars(){
    stars.forEach (starDraw =>{
        if(starDraw.visible){
            ctx.drawImage(star, starDraw.x, starDraw.y, starDraw.w, starDraw.h)
        }
    })
}



function drawTimmer() {
    ctx.font = "20px Arial";
    ctx.fillStyle = "red";
    ctx.fillText("Tiempo: " + timer, 800, 30);
}


// Main draw loop
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground();
    drawMario();
    drawStars();
    starCollision();
    drawTimmer();
    
    
    
    drawScore();
   

    // Mario movement
    if (rightPressed){ 
        marioX += marioSpeed
    }

    if (leftPressed) {
        marioX -= marioSpeed
    }

    if (isJumping) {
        marioY += jumpVelocityY;
        jumpVelocityY += gravity;

        if (rightPressed){
             marioX += marioSpeed * 4;
        }
        if (leftPressed){
             marioY -=  marioSpeed * 4;
        }
    }

    if (marioY >= ground) {
        marioY = ground;
        isJumping = false;
        jumpVelocityY = 0;
    }

    

    requestAnimationFrame(draw);
}



document.addEventListener("keydown", keyPressed);
document.addEventListener("keyup", keyNotPressed);

function keyPressed(e) {

if(!controlInverted){
    if (e.key === "ArrowRight"){
         rightPressed = true;
    }else if (e.key === "ArrowLeft"){
        leftPressed = true;
    }else if (e.key === "ArrowUp" && !isJumping) {
        isJumping = true;
        jumpVelocityY = jumpStrength;
    } else if (e.key === "ArrowDown"){
         downPressed = true;
    }

}else{
    if(e.key==="ArrowRight"){
        leftPressed=true;
    }else if (e.key === "ArrowLeft"){
        rightPressed===true;

    }else if (e.key === "ArrowUp" && !isJumping){
        isJumping=true;
        jumpVelocity=jumpStrength

    }else if (e.key==="ArrowDown"){
        upPressed=true
    }
}
}

function keyNotPressed(e) {

    if(!controlInverted){ 

    if (e.key === "ArrowRight"){ 
        rightPressed = false;
    }else if (e.key === "ArrowLeft"){
        leftPressed = false;
    }else if (e.key === "ArrowUp"){
        upPressed = false;
    }else if (e.key === "ArrowDown"){
        downPressed = false;
    }

}else{
    if(e.key==="ArrowRight"){
        leftPressed=false;
    }else if(e.key === "ArrowLeft"){
        rightPressed=false
    }else if( e.key === "ArrowUp"){
        downPressed=false
    }else if (e.key === "ArrowDown"){
        upPressed = false;
    }
}
}



// Star collision

function starCollision() {

    stars.forEach((star, index) => {
        if (!star.visible) {
            return;
        }

        let touching =
            marioX < star.x + star.w &&
            marioX + marioWidth > star.x &&
            marioY < star.y + star.h &&
            marioY + marioHeight > star.y;

        if (touching && isJumping) {
            star.visible = false;
            crashes++;
            

           
            if ([2, 4, 6].includes(index)) {
                changeSpedd();
            }

            if([3, 5].includes(index)){
                changeControls()
            }
        }
    });
}



// dificultad
function setDifficulty() {

    let difficulty = localStorage.getItem("difficulty") || "easy";

    if (difficulty === "easy"){ 
        fenceSpeedDifficulty = 1;
    }else if (difficulty === "medium"){
        fenceSpeedDifficulty = 2;
    }else if (difficulty === "hard"){
         fenceSpeedDifficulty = 5;
    }

    
}

// endGame
function endGame() {
    timerRunning = false;
    starsText.textContent = "Has conseguido " + crashes + " estrellas";
    modal.style.display = "flex";
}


function resetGame() {
    crashes = 0;
    timer = 20;
    timerRunning = true;

    
    stars.forEach(start => {
        start.visible = true;
    })

    
    marioX = 20;
    marioY = 400;
    

    modal.style.display = "none";
    modal.classList.add("none");
    gameCanvas.classList.remove("none");



    draw();
}

function changeSpedd (){
   marioSpeed=0.1

   setTimeout(()=>{
    marioSpeed=2
   },2000)

}

function changeControls(){
    if (controlInverted){
         return
    }
    
    controlInverted=true

     setTimeout(() => {
        controlInverted = false;
    }, 3000);

}


