const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = false;

const tileSize = 40;
const rows = 14;
const cols = 25;

let powerMode = false;
let gameOver = false;
let score = 0;
let direction = null;

const kallyImg = new Image();
kallyImg.src = "Gemini_Generated_Image_nv22o1nv22o1nv22-removebg-preview.png";

const player = {
    x: 1,
    y: 1
};

const ghosts = [
    {x:23,y:1},
    {x:23,y:12},
    {x:1,y:12},
    {x:12,y:7}
];

let map = [
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,2,2,2,2,2,1,2,2,2,2,2,2,2,2,2,2,2,1,2,2,2,2,3,1],
[1,2,1,1,1,2,1,2,1,1,1,2,1,1,1,2,1,2,1,2,1,1,1,2,1],
[1,2,2,2,1,2,2,2,1,2,2,2,2,2,1,2,2,2,1,2,2,2,1,2,1],
[1,1,1,2,1,1,1,2,1,2,1,1,1,2,1,2,1,1,1,1,1,2,1,2,1],
[1,2,2,2,2,2,1,2,2,2,2,3,2,2,2,2,1,2,2,2,2,2,2,2,1],
[1,2,1,1,1,2,1,1,1,1,2,1,2,1,1,1,1,2,1,1,1,1,1,2,1],
[1,2,2,2,1,2,2,2,2,1,2,2,2,2,2,1,2,2,2,2,1,2,2,2,1],
[1,1,1,2,1,1,1,1,2,1,1,1,2,1,1,1,2,1,1,1,1,2,1,1,1],
[1,2,2,2,2,2,2,1,2,2,2,2,3,2,2,2,2,1,2,2,2,2,2,2,1],
[1,2,1,1,1,1,2,1,1,1,2,1,2,1,1,1,2,1,1,1,1,1,1,2,1],
[1,3,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1],
[1,2,2,2,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1,1,1,2,2,2,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

document.addEventListener("keydown", (e)=>{
    direction = e.key;
});

function drawPixelCat(x,y){
    ctx.shadowColor = "hotpink";
    ctx.shadowBlur = 14;

    const size = 68;
    const offsetX = -14;
    const offsetY = -14;

    ctx.drawImage(
        kallyImg,
        x * tileSize + offsetX,
        y * tileSize + offsetY,
        size,
        size
    );

    ctx.shadowBlur = 0;
}

function drawAlien(x,y){
    ctx.fillStyle="lime";
    ctx.shadowColor="lime";
    ctx.shadowBlur=10;

    ctx.fillRect(x*tileSize+16,y*tileSize+4,2,6);
    ctx.fillRect(x*tileSize+22,y*tileSize+4,2,6);

    ctx.fillRect(x*tileSize+15,y*tileSize+2,4,4);
    ctx.fillRect(x*tileSize+21,y*tileSize+2,4,4);

    ctx.fillRect(x*tileSize+10,y*tileSize+10,20,10);
    ctx.fillRect(x*tileSize+8,y*tileSize+20,24,10);

    ctx.fillStyle="black";
    ctx.fillRect(x*tileSize+15,y*tileSize+13,2,2);
    ctx.fillRect(x*tileSize+23,y*tileSize+13,2,2);

    ctx.shadowBlur=0;
}

function drawStar(cx, cy, spikes, outerRadius, innerRadius, color){
    let rot = Math.PI / 2 * 3;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for(let i=0;i<spikes;i++){
        let x = cx + Math.cos(rot) * outerRadius;
        let y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x,y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x,y);
        rot += step;
    }

    ctx.closePath();

    ctx.shadowColor = color;
    ctx.shadowBlur = 15;

    ctx.fillStyle=color;
    ctx.fill();

    ctx.shadowBlur = 0;
}

function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    for(let i=0;i<rows;i++){
        for(let j=0;j<cols;j++){

            if(map[i][j]===1){
                ctx.shadowColor="#4da6ff";
                ctx.shadowBlur=18;

                ctx.fillStyle="navy";
                ctx.fillRect(j*tileSize,i*tileSize,tileSize,tileSize);

                ctx.shadowBlur=0;
            }

            if(map[i][j]===2){
                drawStar(j*tileSize+20,i*tileSize+20,5,8,4,"yellow");
            }

            if(map[i][j]===3){
                drawStar(j*tileSize+20,i*tileSize+20,5,16,8,"#8defff");
            }
        }
    }

    drawPixelCat(player.x,player.y);
    ghosts.forEach(g=>drawAlien(g.x,g.y));

    ctx.fillStyle="hotpink";
    ctx.font="24px monospace";
    ctx.fillText("SCORE: " + score, 20, 30);
}

function movePlayer(){
    if(gameOver || !direction) return;

    let nx=player.x;
    let ny=player.y;

    if(direction==="ArrowUp") ny--;
    if(direction==="ArrowDown") ny++;
    if(direction==="ArrowLeft") nx--;
    if(direction==="ArrowRight") nx++;

    if(map[ny][nx]!==1){
        player.x=nx;
        player.y=ny;

        if(map[ny][nx]===2){
            map[ny][nx]=0;
            score += 200;
        }

        if(map[ny][nx]===3){
            map[ny][nx]=0;
            powerMode=true;
            setTimeout(()=>powerMode=false,7000);
        }

        checkWin();
        checkCollision();
    }

    draw();
}

function moveGhosts(){
    if(gameOver) return;

    ghosts.forEach(g=>{
        const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
        let valid=dirs.filter(d=>map[g.y+d[1]][g.x+d[0]]!==1);
        let move=valid[Math.floor(Math.random()*valid.length)];

        g.x+=move[0];
        g.y+=move[1];
    });

    checkCollision();
    draw();
}

function checkCollision(){
    ghosts.forEach((g,index)=>{
        if(g.x===player.x && g.y===player.y){

            if(powerMode){
                ghosts[index]={x:12,y:7};
                score += 3000;
            } else {
                endGame("GAME OVER");
            }
        }
    });
}

function checkWin(){
    let left = map.flat().includes(2) || map.flat().includes(3);

    if(!left){
        endGame("YOU SAVED THE GALAXY");
    }
}

function endGame(text){
    gameOver=true;
    document.getElementById("overlay").style.display="flex";
    document.getElementById("message").innerText =
        text + " | FINAL SCORE: " + score;
    document.getElementById("restart").style.display="inline-block";
}

setInterval(movePlayer,90);
setInterval(moveGhosts,500);

kallyImg.onload = () => {
    draw();
};