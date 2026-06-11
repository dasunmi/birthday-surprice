/* COUNTDOWN */

function startCountdown(){

let count=3;

let countdown=document.getElementById("countdown");

countdown.innerHTML=count;

let timer=setInterval(function(){

count--;

if(count>0){
countdown.innerHTML=count;
}
else{

countdown.innerHTML="❤️";

clearInterval(timer);

setTimeout(function(){

window.location.href="gallery.html";

},1000);

}

},1000);

}

/* GIFT BOX */

function openGift(){

const msg=document.getElementById("hiddenMessage");

if(msg){

document.querySelector(".gift-box").style.display="none";

msg.style.display="block";

typeWriter();

}

}

/* TYPEWRITER */

const birthdayMessage=
"Happy Birthday My Love ❤️. Thank you for being my happiness, my comfort, my best friend and my favorite person. I hope this year brings you endless joy, success, good health and unforgettable memories. No matter what happens, you will always have a very special place in my heart. ✨";

let i=0;

function typeWriter(){

let target=document.getElementById("typewriter");

if(!target) return;

function typing(){

if(i<birthdayMessage.length){

target.innerHTML+=birthdayMessage.charAt(i);

i++;

setTimeout(typing,40);

}

}

typing();

}

/* CONFETTI */

const canvas=document.getElementById("confetti");

if(canvas){

const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let pieces=[];

for(let i=0;i<150;i++){

pieces.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
r:Math.random()*6+2
});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

for(let p of pieces){

ctx.beginPath();
ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
ctx.fill();

p.y+=2;

if(p.y>canvas.height){
p.y=-10;
}

}

requestAnimationFrame(draw);

}

draw();

}