const welcomeScreen = document.getElementById("welcomeScreen");
const homeScreen = document.getElementById("homeScreen");
const stageScreen = document.getElementById("stageScreen");
const gardenScreen = document.getElementById("gardenScreen");

const startBtn = document.getElementById("startBtn");
const stagesContainer = document.getElementById("stagesContainer");

const stageTitle = document.getElementById("stageTitle");
const stageText = document.getElementById("stageText");
const stageQuestion = document.getElementById("stageQuestion");

const noteInput = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNote");

const gardenList = document.getElementById("gardenList");

const navHome = document.getElementById("navHome");
const navGarden = document.getElementById("navGarden");

const backHome = document.getElementById("backHome");
const backHome2 = document.getElementById("backHome2");

let currentStage = null;

function showScreen(screen){

document
.querySelectorAll(".screen")
.forEach(s=>s.classList.remove("active"));

screen.classList.add("active");

}

startBtn.addEventListener("click",()=>{
showScreen(homeScreen);
});

function buildStages(){

stagesContainer.innerHTML="";

stages.forEach(stage=>{

const card=document.createElement("div");

card.className="stage-card";

card.innerHTML=`
<div class="stage-left">
   <div class="stage-icon">??</div>
</div>

<div class="stage-center">
   <div class="stage-title">
      ${stage.title || ("????? " + stage.id)}
   </div>
</div>

<div class="stage-right">
   <div class="stage-badge">
      ${stage.id}
   </div>
</div>
`;

card.addEventListener("click",()=>{

currentStage=stage;

stageTitle.textContent =
stage.title || ("مرحله " + stage.id);

stageText.textContent =
stage.text || "متن این مرحله را در data.js وارد کن.";

stageQuestion.textContent =
stage.question || "سوال این مرحله را وارد کن.";

const savedNotes =
JSON.parse(
localStorage.getItem("notes") || "{}"
);

noteInput.value =
savedNotes[stage.id] || "";

showScreen(stageScreen);

});

stagesContainer.appendChild(card);

});

}

function saveNote(){

if(!currentStage) return;

const text = noteInput.value.trim();

let notes =
JSON.parse(
localStorage.getItem("notes") || "{}"
);

notes[currentStage.id]=text;

localStorage.setItem(
"notes",
JSON.stringify(notes)
);

checkGarden(text);

alert("یادداشت ذخیره شد 🌱");

}

function checkGarden(text){

const found = gardenKeywords.some(keyword =>
text.includes(keyword)
);

if(!found) return;

let garden =
JSON.parse(
localStorage.getItem("garden") || "[]"
);

garden.push({
date:new Date().toLocaleDateString("fa-IR"),
text:text
});

localStorage.setItem(
"garden",
JSON.stringify(garden)
);

}

function loadGarden(){

gardenList.innerHTML="";

let garden =
JSON.parse(
localStorage.getItem("garden") || "[]"
);

if(garden.length===0){

gardenList.innerHTML=`
<div class="empty-garden">

<div class="empty-icon">??</div>

<h3>????? ???? ?????</h3>

<p>
???? ?? ????????? ?? ????? ??? ??????? ????
????? ????? ?????? ??.
</p>

</div>
`;

return;
}

garden.reverse().forEach(item=>{

const card=document.createElement("div");

card.className="memory-card";

card.innerHTML=`
<h4>${item.date}</h4>
<p>${item.text}</p>
`;

gardenList.appendChild(card);

});

}

saveNoteBtn.addEventListener(
"click",
saveNote
);

navHome.addEventListener("click",()=>{
showScreen(homeScreen);
});

navGarden.addEventListener("click",()=>{

loadGarden();

showScreen(gardenScreen);

});

backHome.addEventListener("click",()=>{
showScreen(homeScreen);
});

backHome2.addEventListener("click",()=>{
showScreen(homeScreen);
});

buildStages();
