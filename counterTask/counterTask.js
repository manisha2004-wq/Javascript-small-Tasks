let count=0
let display=document.getElementById("display")

function  increment() {
  count=count+1
  display.innerHTML=count
}

function decrement() {
  if (count>0) {
    count=count-1
    display.innerHTML=count
  }
}

function reset() {
  count=0
  display.innerHTML=count
}