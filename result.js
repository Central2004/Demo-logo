// Load score
let score = localStorage.getItem("score");
let total = localStorage.getItem("total");

document.getElementById("scoreText").innerText =
"Score: " + score + " / " + total;

// Navigation
function goQuiz(){
    window.location.href = "quiz.html";
}

function goHome(){
    window.location.href = "index.html";
}

// Comment system (local storage)
function addComment(){
    let input = document.getElementById("commentInput");
    let text = input.value;

    if(text === "") return;

    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    comments.push(text);

    localStorage.setItem("comments", JSON.stringify(comments));

    showComments();
    input.value = "";
}

function showComments(){
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    let box = document.getElementById("comments");
    box.innerHTML = "";

    comments.forEach(c=>{
        let p = document.createElement("p");
        p.innerText = c;
        box.appendChild(p);
    });
}

showComments();