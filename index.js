// document.getElementById("count-el").innerText = 5

let count = 0;
let counter = document.getElementById("counter")

function increment() {
    console.log(count)
    counter.innerText = count
    count = count + 1
}

increment()