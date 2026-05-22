function message():void{ //nothing return by using void
console.log("hello")
}
message()
function message1(name:String):void{
console.log(name)
}
message1("Feba")
function add(a:number,b:number):number{
    return (a+b)
}

let result=add(10,2)
console.log(result)
function throwerror(message:string):never{
    throw new Error(message)
}
throwerror("this is an error message")