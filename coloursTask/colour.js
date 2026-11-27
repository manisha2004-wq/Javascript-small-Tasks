// This full code is calld Random colour generator.

let colourCodes=[0,1,2,3,4,5,6,7,8,9,"a","b","c","d","e","f"]
let display=document.getElementById("display")
let colourunit=document.getElementById("colour-unit")

const changecolour = () => {
  let colourcode="#"

  for (let i=0;i<6;i++) {
    // Math.floor()*16 means from 0 to 15 any random colour will be generated.
    let randNo=Math.floor(Math.random()*16)
    colourcode+=colourCodes[randNo]
  }

  display.style.backgroundColor=colourcode
}
