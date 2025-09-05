let inc = document.getElementById("i");
let dec = document.getElementById("d");
let count = document.getElementById("count");


inc.addEventListener("click", () => {
    count.innerText = parseInt(count.innerText, 10) + 1;
});

dec.addEventListener("click", () => {
    count.innerText = parseInt(count.innerText, 10) - 1;
});