
// Method Overriding
// 1. Single Inheritance – Method Overriding
class device {
    turnon() {
        console.log("Device is turned on");
    }
}
class light extends device {
    turnon() {
        console.log("Lights turn on");
    }
}
let a = new device();
a.turnon();
let b = new device();
a.turnon();

//2. Multilevel Inheritance – Method Overriding
class food{
    prepare(){
        console.log("Food is preparing");
    }
}
class Pizza extends food{
    prepare(){
        super.prepare();
        console.log("Pizza is preparing");

    }
}
class biryani extends food{
    prepare(){
        super.prepare()
        console.log("Biryani is ready");
    }
}
let c = new biryani();
c.prepare();
let d = new Pizza();
d.prepare();

// 3. Method Overriding with Hierarchical Inheritance
class music {
    play() {
        console.log("Playing media");
    }
}
class  song extends music {
    play() { // Overriding Shape
        console.log("playing songs");
    }
}
class podcast extends music {
    play() { // Overriding Shape
        console.log("podcast playing");
    }
}
let r = new song();
r.play();
let s = new podcast();
s.play();