let save = document.getElementById("save")
let counter1 = document.getElementById("counter1")
let counter2 = document.getElementById("counter2")
let countP1 = 0;
let countP2 = 0

function increment1() {
    countP1 += 1
    counter1.textContent = countP1
}

function increment2() {
    countP2 += 1
    counter2.textContent = countP2
}

function saved() {
    let scoreEntry = document.createElement("li")
    scoreEntry.textContent = `${countP1} - ${countP2}`
    save.appendChild(scoreEntry)
    countP1 = 0
    countP2 = 0
    counter1.textContent = countP1
    counter2.textContent = countP2
}