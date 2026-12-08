//example
class vehicle{
    constructor(){
        if(new .target===vehicle){
            throw new Error("Object cannot be initiated")
        }
    }
    start(){
        throw new Error("Start method---> Abstract method")
    }
    stop(){
        throw new Error("stop Method---> Abstract method")
    }
}
class car extends vehicle{
    //concrete method
    //overriding
    start(){
        console.log("Car Start with key Rotation")
    }
    stop(){
        console.log("Car stops with key rotation")
    }
}
let newcar=new car()
newcar.start()
newcar.stop()
class Electricscooty extends vehicle{
    start(){
        console.log("Electric Scooty start with password")
    }
    stop(){
        console.log("Electric scooty stop with password")
    }
}
let newsc=new Electricscooty()
newsc.start()
newsc.stop()