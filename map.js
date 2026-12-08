// 1
let num=[1,2,3,4,5];
let output=[];
for(let i=0; i<num.length;i++){
    let obj = {
        square: num[i]*num[i],
        cube: num[i]*num[i]*num[i]
    };
    output.push(obj);
}
console.log(output);
// map()
let value=[2, 3, 4, 5];
let result=value.map((a1) => {
    return {
        square: a1 * a1,
        cube: a1 * a1 * a1
    };
});
console.log(result);

// 2
let words=["javascript", "react", "python", "java"];
let output1=[];
for(let i=0; i<words.length;i++){
    let obj = {
        name: words[i].toUpperCase(),
        length: words[i].length
    };

    output1.push(obj);
}
console.log(output1);
// map()
let name=["javascript", "react", "python", "java"];
let result2=name.map((a1) => {
    return {
        name: a1.toUpperCase(),
        length: a1.length
    };
});
console.log(result2);

// 3.
let employes = [
    {firstName:"Rahul", lastName:"Sharma"},
    {firstName:"Priya", lastName:"Reddy"},
    {firstName:"Arjun", lastName:"Kumar"}
];
let output3 = [];
for(let i = 0; i < employes.length; i++){
    let fullname = employes[i].firstName + " " + employes[i].lastName;

    output3.push(fullname);
}
console.log(output3);
// map()
let result3 = employes.map((a1) => {
    return a1.firstName + " " + a1.lastName;
});

console.log(result3);

// 4
let student = [
    {name:"Rahul", marks:85},
    {name:"Priya", marks:32},
    {name:"Arjun", marks:65}
];
let output4 = [];
for(let i = 0; i < student.length; i++){
    let obj = {
        name: student[i].name,
        marks: student[i].marks
    };
    if(student[i].marks >= 40){
        obj.result = "Pass";
    }
    else{
        obj.result = "Fail";
    }
    output4.push(obj);
}
console.log(output4);
// map()
let result4 = student.map((a1) => {
    return {
        name: a1.name,
        marks: a1.marks,
        result: a1.marks >= 40 ? "Pass" : "Fail"
    };
});
console.log(result4);

// 5.
let products = [
    {name:"Laptop", price:50000},
    {name:"Mouse", price:800},
    {name:"Keyboard", price:1500}
];
let output5 = [];
for(let i = 0; i < products.length; i++){
    let obj = {
        name: products[i].name,
        price: products[i].price,
        finalPrice: products[i].price + (products[i].price * 18 / 100)
    };
    output5.push(obj);
}
console.log(output5);

// map()
let result5 = products.map((a1) => {
    return {
        name: a1.name,
        price: a1.price,
        finalPrice: a1.price * 1.18
    };
});
console.log(result5);

// 6.
let word = ["abc", "hero"];
let output6 = [];
for(let i = 0; i < word.length; i++){
    let str = "";
    for(let j = 0; j < word[i].length; j++){
        let char = word[i].charCodeAt(j) + 1;
        str = str + String.fromCharCode(char);
    }
    output6.push(str);
}
console.log(output6);
// map()
let characters = ["abc", "hero"];
let result6 = characters.map((a1) => {
    return a1.split("").map((a2) => {
        return String.fromCharCode(a2.charCodeAt(0) + 1);
    }).join("");
});
console.log(result6);