// 1.
let l1 = [10, 20, 30, 40, 50];
let sum = 0;
for(let i = 0; i < l1.length; i++){
    sum = sum + l1[i];
}
let avg = sum / l1.length;
console.log(avg);

// 1.reduce()
let l2 = [10, 20, 30, 40, 50];
let sum1 = l2.reduce((a, b) => {
    return a + b;
});
let avg1 = sum1 / l2.length;
console.log(avg);

// 2.
let l3 = [-10, 20, -5, 30, 0, 40, -2];
let count = 0;
for(let i = 0; i <l3.length; i++){
    if(l3[i] > 0){
        count++;
    }
}
console.log(count);
// reduce()
let a = [-10, 20, -5, 30, 0, 40, -2];

let c = a.reduce((a, b) => {
    if(b > 0){
        return a + 1;
    }
    else{
        return a;
    }
}, 0);
console.log(count);

// 3.
let a1 = [1, 2, 3, 2, 4, 2, 5, 3];
let max = 0;
let element = 0;
for(let i = 0; i < a1.length; i++){
    let count = 0;
    for(let j = 0; j < a1.length; j++){
        if(a1[i] == a1[j]){
            count++;
        }
    }
    if(count > max){
        max = count;
        element = a1[i];
    }
}
console.log(element);
// reduce()
let b = [1, 2, 3, 2, 4, 2, 5, 3];
let frequency = b.reduce((a1,b1) => {
    if(a1[b1]){
        a1[b1]++;
    }
    else{
        a1[b1] = 1;
    }
    return a1;
}, {});
let result = Object.keys(frequency).reduce((a2, b2) => {
    if(frequency[b2] > frequency[a2]){
        return b2;
    }
    else{
        return a2;
    }
});
console.log(Number(result));

// 4.
let d= [10, 15, 20, 25, 30, 35];
let countt = 0;
for(let i = 0; i < d.length; i++){
    if(d[i] % 2 == 0){
        countt++;
    }
}
console.log(countt);
// reduce
let arr3 = [10, 15, 20, 25, 30, 35];

let co= arr3.reduce((a1, b1) => {
    if(b1 % 2 == 0){
        return a1 + 1;
    }
    else{
        return a1;
    }
}, 0);
console.log(co);

// 5.
let e = [1, 2, 2, 3, 1, 4, 2, 3];
let output = {};
for(let i = 0; i < e.length; i++){
    if(output[e[i]]){
        output[e[i]]++;
    }
    else{
        output[e[i]] = 1;
    }
}
console.log(output);

// reduce()
let f = [1, 2, 2, 3, 1, 4, 2, 3];

let out = f.reduce((a1, b1) => {
    if(a1[b1]){
        a1[b1]++;
    }
    else{
        a1[b1] = 1;
    }
    return a1;
}, {});
console.log(out);

// 6.
let g= [10, 50, 30, 80, 60];
let largest = -Infinity;
let second = -Infinity;
for(let i = 0; i <g.length; i++){
    if(g[i] > largest){
        second = largest;
        largest =g[i];
    }
    else if(g[i]>second && g[i]!= largest){
        second = g[i];
    }
}
console.log(second);
// reduce()
let result1 = g.reduce((a1, b1) => {
    if(b1 > a1.largest){
        a1.second = a1.largest;
        a1.largest = b1;
    }
    else if(b1 > a1.second && b1 != a1.largest){
        a1.second = b1;
    }
    return a1;
}, {
    largest: -Infinity,
    second: -Infinity
});
console.log(result1.second);

// 7.
let students = [
    {name:"Rahul", marks:80},
    {name:"Priya", marks:90},
    {name:"Arjun", marks:70}
];
let total = 0;
for(let i = 0; i < students.length; i++){
    total = total + students[i].marks;
}
console.log(total);
// reduce()
let total1= students.reduce((a1, b1) => {
    return a1 + b1.marks;
}, 0);
console.log(total1);

// 8.
let cart = [
    {name:"Laptop", price:50000},
    {name:"Mouse", price:800},
    {name:"Keyboard", price:1500}
];
let s= 0;
for(let i = 0; i < cart.length; i++){
    s+= cart[i].price;
}
console.log(s);
// reduce()
let s1 = cart.reduce((a1, b1) => {
    return a1 + b1.price;
}, 0);
console.log(s1);

// 9.
let h = ["javascript", "react", "python", "java"];
let coun = 0;
for(let i = 0;i<h.length;i++){
    for(let j = 0;j<h[i].length;j++){
        if("aeiou".includes(h[i][j])){
            coun++;
        }
    }
}
console.log(coun);
// reduce()
let a4= ["javascript", "react", "python", "java"];

let cou = a4.reduce((a1, b1) => {
    let vowels = b1.split("").reduce((a2, b2) => {
        if("aeiou".includes(b2)){
            return a2 + 1;
        }
        else{
            return a2;
        }
    }, 0);
    return a1 + vowels;
}, 0);
console.log(cou);