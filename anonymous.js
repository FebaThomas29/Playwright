let sample=()=>
{
    sample=20
    console.log("Welcome to my program"+" "+sample)
}
sample()

//Parameterized fuction 
const sample1=(a,b)=>
{
console.log(a*b)
}
sample1(2,5)

//new way

const multinew=(a,b)=>a*b
console.log(multinew(2,7))

//return type anonymous fuction
let value=(a,b)=>
{
  return a-b
}
console.log(value(10,5))
