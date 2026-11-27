console.log("Hello World")



var a=10
var b=23.5
var c="hello"
var d=true
var e
var f=null

console.log(typeof a)
console.log(typeof b)
console.log(typeof c)
console.log(typeof d)
console.log(typeof e)
console.log(typeof f)

var x=10
var y=20
console.log(x+y)

// strict operators === /==
var x=10
var y="10"
// If we want to check only vakue
console.log(x==y)  // true (loose equality)
// If we want to check both datatype and value
console.log(x===y) // false (strict equality)


// if-else statement
var n=10
var m="10"
if (n===m) {
  console.log("true")
}else {
  console.log("false")
}


// else-if statement
var n=10
var m=20
var o=30
if (n>m) {
  console.log("n is greater")
} else if (m>n && m>o) {
  console.log("m is greater")
} else {
  console.log("o is greater")
}


// while loop
// i is initial value
// inside while loop condition to stop the loop
// i++ means inresing the value until loop stops
 let i=1 
 while (i<=5) {
  console.log(i)
  i++
 } 

//  for loop

for (var index=0;index<5;index++) {
  console.log(index)
}


// Functions

function myFun() {
  console.log("Good Morning")
}
myFun()
myFun()

// addition of two numbers
function add(a,b) {
  return a+b
}
console.log(add(10,20))


// functions using const 
// function declaration
function myFun(num1,num2) {
  console.log(num1-num2)
}
myFun(5,10)

// function expression
const fun1= function(num1,num2) {
  console.log(num1+num2)
}

// arrow function
const fun2= (num1,num2) => {
  console.log(num1+num2)
}

// more simpler way like lambda functions
const fun3=(num1,num2) => num1+num2

myFun(2,3)


// Arrays
let arr=[10,"hello",true,234.25]
console.log(arr[0])
console.log(arr[1])
console.log(arr[2])

// for (let i=0,len=arr.length;i<len;i++) {
//   console.log(arr[i])
// }



for (const i of arr) {
  console.log(i)
}

console.log(arr)

// add element in last
arr.push(123)
// delete last element
arr.pop()

// remove first element
arr.shift()
// add element in first
arr.unshift("Hii")

console.log(arr)


let obj={
  id:5456,
  name:"manisha",
  techstack:["Python","JavaScript","HTML","CSS"]
}

console.log(obj.id)
console.log(obj.name)
console.log(obj.techstack)
console.log(obj.techstack[0])