const words = [
{word:"APPLE",hint:"Một loại trái cây"},
{word:"PHONE",hint:"Thiết bị gọi điện"},
{word:"TABLE",hint:"Đồ dùng học bài,hay còn gọi là bàn học"},
{word:"SCHOOL",hint:"Nơi học tập"},
{word:"COMPUTER",hint:"Máy lập trình"},
{word:"KEYBOARD",hint:"Thiết bị dùng để gõ chữ trên máy tính"},
{word:"MOUSE",hint:"Thiết bị điều khiển con trỏ máy tính"},
{word:"INTERNET",hint:"Mạng kết nối toàn cầu"},
{word:"PRINTER",hint:"Máy dùng để in tài liệu"},
{word:"LAPTOP",hint:"Máy tính xách tay"}
];

let currentWord="";
let score=0;
let life=3;
let time=15;
let timer;

document.getElementById("playerName").innerText=
localStorage.getItem("currentPlayer");

function scramble(word){

return word.split('').sort(()=>Math.random()-0.5).join('');

}

function startTimer(){

clearInterval(timer);

time=15;

document.getElementById("time").innerText=time;

timer=setInterval(()=>{

time--;

document.getElementById("time").innerText=time;

if(time<=0){

life--;

document.getElementById("life").innerText=life;

if(life<=0){

gameOver();

}else{

newWord();

}

}

},1000);

}

function newWord(){

let random=words[Math.floor(Math.random()*words.length)];

currentWord=random.word;

document.getElementById("scrambled-word").innerText=scramble(currentWord);

document.getElementById("hint").innerText="💡 "+random.hint;

document.getElementById("answer").value="";

startTimer();

}

function checkAnswer(){

let userAnswer = document.getElementById("answer").value.toUpperCase();

if(userAnswer === currentWord){

score++;

document.getElementById("score").innerText = score;

document.getElementById("message").innerText = "🎉 Chính xác!";

document.getElementById("correctSound").play();
/* animation */

let word=document.getElementById("scrambled-word");

word.classList.add("correct-animation");

setTimeout(()=>{
word.classList.remove("correct-animation");
},400);


/* kiểm tra thắng */

if(score >= 10){

document.getElementById("message").innerText = "🏆 Bạn đã chiến thắng!";

setTimeout(() => {

saveScore();

showRanking();

},1000);

return;

}

newWord();

}else{

life--;

document.getElementById("life").innerText = life;

document.getElementById("message").innerText = "❌ Sai rồi!";

if(life <= 0){

gameOver();

}else{

newWord();

}

}

}
function gameOver(){

clearInterval(timer);

saveScore();

showRanking();

}

function saveScore(){

let name = localStorage.getItem("currentPlayer");

if(!name) return;

let rankings = JSON.parse(localStorage.getItem("rankings")) || [];

/* tìm index thay vì find */
let index = rankings.findIndex(r => r.name === name);

if(index !== -1){

/* đã tồn tại → cập nhật điểm */
if(score > rankings[index].score){
rankings[index].score = score;
}

}else{

/* chưa có → thêm mới */
rankings.push({
name: name,
score: score
});

}

/* sắp xếp */
rankings.sort((a,b)=>b.score-a.score);

localStorage.setItem("rankings", JSON.stringify(rankings));

}
function showRanking(){

document.querySelector(".game-container").style.display="none";
document.getElementById("ranking").style.display="block";

document.getElementById("finalScore").innerText = score;

let rankings = JSON.parse(localStorage.getItem("rankings")) || [];

let list = document.getElementById("rankList");

list.innerHTML = "";

rankings
.filter(r => r.name)   // bỏ null
.slice(0,5)
.forEach((r,index)=>{

let icon="👤";

if(index==0) icon="🥇";
if(index==1) icon="🥈";
if(index==2) icon="🥉";

let li=document.createElement("li");

/* highlight người chơi hiện tại */
if(r.name === localStorage.getItem("currentPlayer")){
li.style.border = "2px solid #4CAF50";
}

li.innerHTML = icon + " " + r.name + " - ⭐ " + r.score;

list.appendChild(li);

});

}
newWord();
