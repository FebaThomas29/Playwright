let employee={
    firstname:"Feba",
    lastname:"Thomas",
    id:6,
    fullname:function(){
      return this.firstname+ " " +this.lastname
    }
}
console.log(employee.firstname)
console.log(employee.lastname)
console.log(employee.fullname()) //dot notation
//another method to call - bracket notation
console.log(employee["firstname"])
//adding new property
employee.gender="Female",
console.log(employee.gender)
//to remove a property
delete employee.gender
console.log(employee.gender)

//using forin loop
for(const key in employee)
{
    if(typeof employee[key]==="function"){
        console.log(key+":",employee[key]())
    }
    else{
        console.log(key+":",employee[key])
    }
}