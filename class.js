class Student{
    constructor(name,id){
        this.name=name
        this.id=id
    }
    details(){
        console.log("Name is "+this.name)
        console.log("id is "+this.id)
    }
}
const student1 = new Student("FEBA", "10")
student1.details()
const student2 = new Student("VINIL", "13")
student2.details()



