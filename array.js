let num=[1,2,3,4,5] //array literal form
console.log(num)

//using array constructor
let num1=Array(1,2,3,4,5)
console.log(num1)

//using new keyword constructor
let num2= new Array(1,2,3)
console.log(num2)

let num3=Array(3)
num3[0]=2
num3[1]=5
num3[2]=7
console.log(num3)

num3.push(10) //to add a value to the end of the array
console.log(num3)

let flowers= ["Jasmine","Daliya","Rose"]
console.log(flowers)

//filter function
let number=[1,2,3,4,5]
let filternumber=number.filter(n=> n>3)
console.log(filternumber)
//ascending order
let numberarray=[4,1,6,2,8,10]
numberarray.sort((a,b)=> a-b) //if result is negative a come before b, if positive b comes before a , if zero it remains same order
console.log(numberarray)

//descending order
let numberarray1=[4,1,6,2,8,10]
numberarray1.sort((a,b)=> b-a) //if result is negative a come before b, if positive b comes before a , if zero it remains same order
console.log(numberarray1)

//ascending order of array string values
let Stringarray= ["Jasmine","Daliya","Rose"]
Stringarray.sort()
console.log(Stringarray)

//descending order of array string values
Stringarray.sort().reverse()
console.log(Stringarray)