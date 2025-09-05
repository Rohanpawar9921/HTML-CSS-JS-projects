let green = document.getElementsByClassName("green")[0];
let red = document.getElementsByClassName("red")[0];
let blue = document.getElementsByClassName("blue")[0];
let box = document.getElementsByClassName("box")[0];


red.addEventListener("click", ()=> {
    box.style.backgroundColor = "red";
})


green.addEventListener("click", () => {
    box.style.backgroundColor = "green";
})

blue.addEventListener("click", () => {
    box.style.backgroundColor = "blue";
})