//  function getitem(){
//         console.log(this.name);
//         console.log(this.age);
//      };


// const person1={
//     name:"dennees",
//     age:30,
//     method:getitem,
// };

// const person2={
//     name:"adam",
//     age:100,
//       method:getitem,
// };
// person1.method();
// person2.method();

// map 

// add values using set 

// const myMap=new Map();
// myMap.set("name", "Hidha");
// myMap.set("age", 25);

// : Get values using .get()

// console.log(myMap.get("name"));
// console.log(myMap.get("age"));
// console.log(myMap.has("age"));
// console.log(myMap.size);
// console.log(myMap.delete("name"));
// console.log(myMap.get("name"));
// console.log(myMap.clear());




//  Looping through a Map

// const map= new Map([
//     ["fruit","watermelon"],
//     ["color","red"],
// ]);
// map.forEach(function(value,key){
//     console.log(key+":"+value);
    
// });


// // set 

// const key ={};
// key.name="hidha";
// key.age=20;
// key.age=30;
// key[" clr "]="red";
// console.log(key);

// call apply bind 

// let names = {
//     firstname:"hidha",
//     lastname:"mehak",
// }
//    let fullname=function(){
//     console.log(this.firstname+" "+this.lastname);
//     }

// fullname.call(names);

// let name2 = {
//     firstname:"ayisha",
//     lastname:"riza",
// }

// // function borrowing 

// fullname.call(name2);


// first class function 

// const num=[2,4,6,8];
// function double(a){
//   return a*2;
// }
// const doubled =num.map(double);
// console.log(doubled);


// math function 

// let x=-4.9;
// console.log(Math.round(x));

// let y=-4.9;
// console.log(Math.ceil(y));

// let z=-4.9;
// console.log(Math.floor(z));

// let a=-4.9;
// console.log(Math.trunc(a));

// call 

// Call Immediately with Custom this

// function sayhello(){
//   console.log("hello, "+this.name);
// }
// const userr={name:"mehakk"};
// sayhello.call(user);

// function greet(greeting,punctuation){
  // console.log(greeting+","+this.name+punctuation);
// }

// greet.call(userr,["good",'morning']);


// prototype 

// function stack(){
//     this.item=[]
// }
// stack.prototype.hey="hi";
// stack.prototype.p=function (a){
//   arr=this.item;
//   arr.push(a);
//   console.log(arr);
// }
// stack.prototype.hi=function(){
//   console.log("hi there")
//   console.log(this.item);
// }
// console.log(stack.prototype)

// let a=new stack()
// a.__proto__.l="sayhi"
// // console.log(a.prototype)
// console.log(a.__proto__)
// a.p(10)
// a.p(10)
// a.p(23)
// a.p(234)


// function hey(){
// }

// hey.__proto__.sayhi=function(){
//   console.log("hi.there")
// }

// hey.sayhi()