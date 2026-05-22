const student={
    name:"Feba",
    rollno:10,
    //details:()=>{
    details:function(){
        console.log("Hello")
    }
}
console.log(student.name+ " " +student.rollno)
student.details()
const add={
    num:(a,b)=>{
        console.log(a+b)
    }
}
add.num(3,4)

//ES6 version after use short hand method
const employee ={
    sample:"Hello",
    test1(){
console.log("First test"+ "  "+this.sample)
    }
}
employee.test1()

//console.log("First test"+ "  "+this.sample) // we can refer only objectname.propertyname