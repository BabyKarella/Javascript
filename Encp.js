class student{
    #Name
    #rollno
    #course
    #fees
    constructor(Myname,Myrollnum,mycourse,myfee){
        this.#Name=Myname;
        this.#rollno=Myrollnum;
        this.#course=mycourse;
        this.#fees=myfee;   
    }
    getname(){
        return this.#Name;
    }
    getrollno(){
        return this.#rollno;
    }
    getcourse(){
        return this.#course;
    }
    getfees(){
        return this.#fees;
    }
    setname(newname){
        this.#Name=newname;
    }
    setroll(newroll){
        this.#rollno=newroll;
    }
    setcourse(newcourse){
        this.#course=newcourse;
    }
    setfee(newfee){
        this.#fees=newfee;
    }
}
let p=new student("Baby",576,"python",40000)
console.log("Before Updation")
console.log("My Name:",p.getname());
console.log("My Roll num:",p.getrollno());
console.log("My Course:",p.getcourse());
console.log("My fees:",p.getfees());
//updating values
p.setname("Ishu")
p.setroll(678)
p.setcourse("java")
p.setfee(60000)
console.log("After updation")
console.log("My Name:",p.getname());
console.log("My Roll num:",p.getrollno());
console.log("My Course:",p.getcourse());
console.log("My fees:",p.getfees());
