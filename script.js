// Music element
const music = document.getElementById("bg-music");

// Autoplay fix (click once anywhere to enable music)
document.addEventListener("click", () => {
  if(music.paused) music.play().catch(err => console.log(err));
}, {once:true});

// Photos slideshow
const photos = document.querySelectorAll(".photo");
let current = 0;
function highlightPhoto(){
  photos.forEach(p=>p.classList.remove("active"));
  photos[current].classList.add("active");
  current=(current+1)%photos.length;
}
highlightPhoto();
setInterval(highlightPhoto,3000);

// Confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti=[];
const colors=["#ff3399","#ff66b2","#ffccff","#ffffff","#ffe066"];
for(let i=0;i<150;i++){
  confetti.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*6+2,
    d:Math.random()*15+5,
    color:colors[Math.floor(Math.random()*colors.length)],
    tilt:Math.random()*10-10,
    tiltAngle:0,
    tiltAngleIncrement:Math.random()*0.07+0.05
  });
}

function drawConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confetti.forEach(p=>{
    p.tiltAngle+=p.tiltAngleIncrement;
    p.y+= (Math.cos(p.d)+1+p.r/2)/2;
    p.tilt = Math.sin(p.tiltAngle)*12;
    if(p.y>canvas.height){p.y=-10;p.x=Math.random()*canvas.width;}
    ctx.beginPath();
    ctx.lineWidth = p.r/2;
    ctx.strokeStyle=p.color;
    ctx.moveTo(p.x+p.tilt+p.r/4,p.y);
    ctx.lineTo(p.x+p.tilt,p.y+p.tilt+p.r/4);
    ctx.stroke();
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();

// Adjust canvas on resize
window.addEventListener("resize",()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// ------------------- Cake Click Celebration -------------------
const cake = document.getElementById("cake");
cake.addEventListener("click", ()=>{
  // Play music if paused
  if(music.paused) music.play().catch(err=>console.log(err));
  // Generate balloons
  createBalloons(20);
});

function createBalloons(num){
  const colors = ["#ff3399","#ff66b2","#ffccff","#ffff66","#66ffcc","#66ccff"];
  for(let i=0;i<num;i++){
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    balloon.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
    balloon.style.left = Math.random()*window.innerWidth + "px";
    balloon.style.animationDuration = (4 + Math.random()*3) + "s";
    document.body.appendChild(balloon);
    balloon.addEventListener("animationend", ()=>balloon.remove());
  }
}
