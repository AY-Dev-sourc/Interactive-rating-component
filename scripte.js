let numbers = document.querySelectorAll(".numbers");
let output = document.getElementById("output");
let btn = document.getElementById("btn");
let container = document.querySelector(".container");

let nextIndex = null;

numbers.forEach((number,index) => {
    number.addEventListener("click",()=>{
        numbers.forEach(number => number.classList.remove("selected"));
        nextIndex = index + 1;

        number.classList.add("selected");
    });
});

btn.addEventListener("click",()=>{
    if(nextIndex){
        output.innerHTML = `You selected ${nextIndex} of 5`
        container.classList.add("flipped");
    }
});