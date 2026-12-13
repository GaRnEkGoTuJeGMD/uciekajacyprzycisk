"use strict";

const btn = document.getElementById("run-btn")
const container = document.getElementById("game-container")
const score = document.getElementById("score")

function moveButton() {
  const maxX = container.clientWidth - btn.offsetWidth;
  const maxY = container.clientHeight - btn.offsetHeight;
  const newX = Math.floor(Math.random() * maxX);
  const newY = Math.floor(Math.random() * maxY);
  btn.style.left = newX + "px";
  btn.style.top = newY + "px";
}

btn.addEventListener("mouseover", moveButton)

let clicks = 0;
let winAt = 3;
btn.addEventListener("click", function(){
    clicks = clicks + 1;
    score.textContent = "Kliknięcia: " + clicks;
    if (click >= winAt){
        btn.removeEventListener("mouseover", moveButton);
        btn.textContent = "Brawo!";
    }
});