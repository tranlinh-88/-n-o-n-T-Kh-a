function dangky(){

let user=document.getElementById("newUser").value;
let pass=document.getElementById("newPass").value;

let users=JSON.parse(localStorage.getItem("users")) || [];

let exist=users.find(u=>u.username===user);

if(exist){

document.getElementById("msg").innerText="Tài khoản đã tồn tại";

}else{

users.push({username:user,password:pass});

localStorage.setItem("users",JSON.stringify(users));

document.getElementById("msg").innerText="Đăng ký thành công";

/* quay về login */

setTimeout(()=>{

window.location.href="login.html";

},1500);

}

}

function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

let users=JSON.parse(localStorage.getItem("users")) || [];

let found=users.find(u=>u.username===user && u.password===pass);

if(found){

localStorage.setItem("currentPlayer",user);

/* chuyển sang game */

window.location.href="index.html";

}else{

document.getElementById("error").innerText="Sai tài khoản hoặc mật khẩu";

}

}

function logout(){

localStorage.removeItem("currentPlayer");

window.location.href="login.html";

}