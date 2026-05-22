class Person{
    age=10
    get location(){
        return "india"
    }
    constructor(firstname, lastname){
        this.firstname=firstname
        this.lastname=lastname
    }
    fullname(){
        console.log(this.firstname+" "+this.lastname)

    }


}
const Person1=new Person("FEBA","Thomas")
Person1.fullname()
console.log(Person1.age)
console.log(Person1.location)