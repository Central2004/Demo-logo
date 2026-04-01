
const USER = "Kimuli";
const PASS = "4321";

function login(){
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if(u === USER && p === PASS){
        window.location.href = "quiz.html";
    } else {
        alert("Wrong credentials");
    }
}