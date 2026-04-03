// 1.anonymus function 

//  Assigned to a variable

// const greet = function(){
// console.log("fresh start");
// };
// greet();

// passed directly (call back)

// setTimeout(function(){
//     console.log("it will take 2 sec to load");                  
// },2000);

// 2.arrow function 

// single expression 

// let numbers = x=> x*x;
// console.log(numbers(5));

// printing texts with arrow function 

// let name = ()=>{
//     return "hellooo";
// }
// console.log(name ());

// printing texts without arrow function 

// let name = function(){
//     return "good morning";
// }
// console.log(name());

// arrow function return value by default 

// let name = ()=>"hello";
// console.log(name());

// 3.function expression  

// const greet = function() {
//   console.log("Hello!");
// };
// greet();


// scope 

// let x = 10; // global

// function test() {
//   var y = 20; // function-scoped
//   if (true) {
//     let z = 30; // block-scoped
//     console.log(x, y, z); // 10, 20, 30
//   }
//   // console.log(z); // ReferenceError: z is not defined
// }
// test();


// lexical scope 

// function outer (){
//     let toy = "car";

//     function inner (){
//         console.log(toy);
//     }
//     inner();
// }
// outer();

// recusion 

// function countdown(n) {
//   if (n === 0) return; // stop when n is 0
//   console.log(n);
//   countdown(n - 1); // ask yourself to do the smaller job
// }

// function countdown(n){
// if(n===0)return;
// console.log(n);
// countdown(n-1);
// }
// countdown(10);

// function countdown(n){
//     if(n===0)return;
//     console.log(n);
//     countdown(n-1); 
// }
// countdown(3);
// countdown(8);

// call back function 

// function add (a,b){
//     return a+b;
// };

// function sub (a,b){
//     return a-b;
// };

// function mul (a,b){
//     return a*b;
// };

// function calc (a,b,callback){
//     return  callback(a,b);
// };

// console.log(calc(10,20,add));    //calc = higher order function//
// console.log(calc(10,20,sub));    //add,sub,mul=callback function//
// console.log(calc(10,20,mul));  
 
// another prob 

// function circleArea(radius){
//     return Math.PI*radius*radius;
// }

// function squareArea(side){
//     return side*side; 
// }

// function triangleArea(side){
//     return Math.sqrt(3)/4 * side * side;
// }

// function calculateArea(value,callback){
//    console.log(callback(value));
// }

// calculateArea(5,circleArea);
// calculateArea(5,squareArea); 
// calculateArea(5,triangleArea);

// IIFE(immedietly invoked function expression)

// You can pass arguments into an IIFE: 

// (function(name){
//     console.log("hello, " + name );
// })("hidha");

                                                     // Rest parameter

// function sum(...num){
//     console.log(num.reduce((acc,cur)=> acc+cur,0));
// }
// sum(60,50,4,10,4,5,9);

// let arr =[2,3,4];
// // let next = [10,100,1000];
// // let main=[...arr,50,40,5]
// // console.log(main);

// function multiply(a,b,c){
//     return a*b*c;
// }

// console.log(multiply(...arr));
