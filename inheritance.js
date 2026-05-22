class Animal{
    constructor (name){
        this.name=name
    }
    sound(){
        console.log(this.name+" Dog is Barking ")
    }
}

//Dog class is inheriting properties of Animal class
class Dog extends Animal{

    constructor(name1,breed){
        //constuctor is denoted by super
       super(name1)
       this.breed=breed
    }
    breedtype(){
        console.log(this.name+" "+this.breed)
    }

}
let animals= new Dog("Jimmy", "Pug")
animals.breedtype()
animals.sound()
