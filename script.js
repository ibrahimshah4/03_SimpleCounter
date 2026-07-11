let count = Number(localStorage.getItem("count")) || 0;

const countDisplay = document.getElementById("count");
const statusDisplay = document.getElementById("status");

const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");


function updateCounter(){

    countDisplay.textContent = count;

    localStorage.setItem("count", count);

    decreaseBtn.disabled = count === 0;


    if(count % 2 === 0){
        countDisplay.style.color = "royalblue";
    }
    else{
        countDisplay.style.color = "crimson";
    }


    countDisplay.classList.add("animate");

    setTimeout(function(){
        countDisplay.classList.remove("animate");
    },200);
}

increaseBtn.addEventListener("click",function(){

    count++;

    updateCounter();

});


decreaseBtn.addEventListener("click",function(){

    if(count>0){

        count--;

        updateCounter();

    }

});


resetBtn.addEventListener("click",function(){

    count=0;

    updateCounter();

});

updateCounter();