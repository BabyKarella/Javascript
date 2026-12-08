//Example 1
class mobile{
    #brand
    #model
    #price
    #storage
    constructor(Mybrand,Mymodel,myprice,mystorage){
        this.#brand=Mybrand;
        this.#model=Mymodel;
        this.#price=myprice;
        this.#storage=mystorage;   
    }
    getbrand(){
        return this.#brand;
    }
    getmodel(){
        return this.#model;
    }
    getprice(){
        return this.#price;
    }
    getstorage(){
        return this.#storage;
    }
    setbrand(newbrand){
        this.#brand=newbrand;
    }
    setmodel(newmodel){
        this.#model=newmodel;
    }
    setprice(newprice){
        this.#price=newprice;
    }
    setstorage(newstorage){
        this.#storage=newstorage;
    }
}
let p=new mobile("Oppo","A57",35000,"8GB")
console.log("Before Updation")
console.log("My Brand:",p.getbrand());
console.log("My Model:",p.getmodel());
console.log("My Price:",p.getprice());
console.log("My Storage:",p.getstorage());
//updating values
p.setbrand("Real me")
p.setmodel("P4 Pro")
p.setprice(50000)
p.setstorage("12GB")
console.log("After updation")
console.log("My Brand:",p.getmodel());
console.log("My Model:",p.getbrand());
console.log("My Price:",p.getprice());
console.log("My Storage:",p.getstorage());

//Example 2
class product{
    #name
    #id
    #category
    #price
    constructor(myname,myid,mycategory,myprice){
        this.#name=myname;
        this.#id=myid;
        this.#category=mycategory;
        this.#price=myprice;
    }
    getname(){
        return this.#name;
    }
    getid(){
        return this.#id;
    }
    getcategory(){
        return this.#category;
    }
    getprice(){
        return this.#price;
    }
    setname(newname){
        this.#name=newname;
    }
    setid(newid){
        this.#id=newid;
    }
    setcategory(newcategory){
        this.#category=newcategory;
    }
    setprice(newprice){
        this.#price=newprice;
    }
}
let p1=new product("Laptop",101,"Electronics",50000);
console.log("Before Updation");
console.log("Product Name:",p1.getname());
console.log("Product ID:",p1.getid());
console.log("Category:",p1.getcategory());
console.log("Price:",p1.getprice());
p1.setname("Mobile");
p1.setid(202);
p1.setcategory("Smartphone");
p1.setprice(30000);
console.log("After Updation");
console.log("Product Name:",p1.getname());
console.log("Product ID:",p1.getid());
console.log("Category:",p1.getcategory());
console.log("Price:",p1.getprice());

//example 3
class movie{
    #Name
    #director
    #genre
    #rating
    constructor(Myname,Mydirector,Mygenre,Myrating){
        this.#Name=Myname;
        this.#director=Mydirector;
        this.#genre=Mygenre;
        this.#rating=Myrating;
    }
    getname(){
        return this.#Name;
    }
    getdirector(){
        return this.#director;
    }
    getgenre(){
        return this.#genre;
    }
    getrating(){
        return this.#rating;
    }
    setname(newname){
        this.#Name=newname;
    }
    setdirector(newdirector){
        this.#director=newdirector;
    }
    setgenre(newgenre){
        this.#genre=newgenre;
    }
    setrating(newrating){
        this.#rating=newrating;
    }
}
let m=new movie("Bhahubali","S.S. Rajamouli","Action",10);
console.log("Before Updation");
console.log("Movie Name:",m.getname());
console.log("Director:",m.getdirector());
console.log("Genre:",m.getgenre());
console.log("Rating:",m.getrating());
//updating values
m.setname("Pushpa");
m.setdirector("Sukumar");
m.setgenre("Drama");
m.setrating(8);
console.log("After Updation");
console.log("Movie Name:",m.getname());
console.log("Director:",m.getdirector());
console.log("Genre:",m.getgenre());
console.log("Rating:",m.getrating());
