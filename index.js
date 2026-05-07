const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");
const counterLabel = document.getElementById("counterLabel");


let counter  = 0;

increaseBtn.onclick = function(){
  counter++;
  counterLabel.textContent = counter;
}
decreaseBtn.onclick = function(){
  if (counter > 0) {
    counter--;
    counterLabel.textContent = counter;
  }
}


resetBtn.onclick = function(){
  counter = 0;
  counterLabel.textContent = counter;
}
