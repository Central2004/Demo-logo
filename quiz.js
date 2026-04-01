let isPro = false;

const data = [
    {text:"You won $1000 click now!", ans:"scam"},
    {text:"Bank statement available", ans:"safe"},
    {text:"Verify your account now!", ans:"scam"}
];

let i = 0;
let score = 0;

let map = L.map('map').setView([0,0],2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

function speak(msg){
    let s = new SpeechSynthesisUtterance(msg);
    speechSynthesis.speak(s);
}

function show(){
    if(i >= data.length){
        drawChart();
        return;
    }

    let q = data[i];

    let el = document.createElement("p");
    el.innerText = q.text;
    el.draggable = true;

    el.ondragstart = e=>{
        e.dataTransfer.setData("ans", q.ans);
    };

    let qBox = document.getElementById("question");
    qBox.innerHTML="";
    qBox.appendChild(el);
}

async function getLoc(){
    try{
        let r = await fetch("https://ipapi.co/json/");
        let d = await r.json();
        return d;
    }catch{
        return {latitude:0, longitude:0, city:"Unknown"};
    }
}

async function drop(type){
    let loc = await getLoc();

    if(data[i].ans === type){
        score++;
        speak("Correct");
    } else {
        speak("Wrong");
    }

    map.setView([loc.latitude, loc.longitude],10);
    L.marker([loc.latitude, loc.longitude]).addTo(map)
    .bindPopup("Scam Source").openPopup();

    document.getElementById("info").innerHTML = "📍 " + loc.city;

    i++;
    updateProgress();
    show();

function updateProgress(){
    let p = (i/data.length)*100;
    document.getElementById("progress").style.width = p+"%";
}

document.getElementById("scam").ondrop = e=>{
    e.preventDefault();
    drop("scam");
};

document.getElementById("safe").ondrop = e=>{
    e.preventDefault();
    drop("safe");
};

document.querySelectorAll(".drop").forEach(d=>{
    d.ondragover = e=>e.preventDefault();
});


function playMusic(){
    let music = document.getElementById("music");

    music.play().then(()=>{
        console.log("Music playing");
    }).catch(err=>{
        console.log("Playback blocked:", err);
    });
}

function pauseMusic(){
    document.getElementById("music").pause();
}

function upgrade(){
    alert("Upgrade to PRO for advanced features");
}

function drawChart(){
    new Chart(document.getElementById("chart"),{
        type:"bar",
        data:{
            labels:["Score","Missed"],
            datasets:[{
                data:[score, data.length-score]
            }]
        }
    });
}

function addComment(){
    let input = document.getElementById("commentInput");
    let text = input.value;

    if(text === "") return;

    let p = document.createElement("p");
    p.innerText = text;

    document.getElementById("commentsList").appendChild(p);

    input.value = "";
}

// Start app
show();
document.body.addEventListener("click", () => {
    let music = document.getElementById("music");
    music.play();
}, { once: true });
// Go back to home
function goHome(){
    window.location.href = "index.html";
}

function goResult(){
    // Save score before leaving
    localStorage.setItem("score", score);
    localStorage.setItem("total", data.length);

    window.location.href = "result.html";
}
function login(){
    window.location.href = "quiz.html";
}