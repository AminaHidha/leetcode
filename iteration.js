// 1.forEach()

// let arr=["apple","orange","mango","banana"];
// arr.forEach(function(each,index){
//     console.log(index,each);
// })
    // using arrow function

// let num =[3,6,9,12];
// num.forEach(num=>console.log(num*2));


// 2.map()

let numbers =[2,4,6,8,10];
numbers.map(function(num){
    console.log(num*2);
})
     // uppercase

    //  let fruits=["apple","mango","orange","banana"];
    //  let upper=fruits.map(fruit=>fruit.toUpperCase());

    //   console.log(upper);

    // extract property from object

    // const datas=[
    //     {name:"hidha",age:10},
    //     {name:"hana",age:21},
    //     {name:"dana",age:9}
    // ];
    // let names =datas.map(data=>data.name);
    // console.log(names);

// 3.filter

// let numbers = [1, 2, 3, 4, 5];

// let evenNumbers = numbers.filter(function(num) {
//   return num % 2 === 0;  // keep only even numbers
// });

// console.log(evenNumbers);

        // filter words longer than 5

    // let words= ["morning","tea","breakfast","cofee"];
    // let leng=words.filter(five=> five.length>5);
    // console.log(leng);
     
        //  filter object (people above 18)
    
    //     const datas=[
    //     {name:"hidha",age:18},
    //     {name:"hana",age:21},
    //     {name:"dana",age:9}
    // ];
    // let names =datas.filter(data=> data.age>=18);
    // console.log(names);

// 4.some

// let numbers = [1, 2, 3, 4, 5];

// let evenNumbers = numbers.some(function(num) {
//   return num % 2 === 0;  // keep only even numbers
// });

// console.log(evenNumbers);

    //    all No. are negative

//     let numbers = [1, -2, 3, -4, 5];

// let evenNumbers = numbers.some(function(num) {
//   return num<0;  // keep only even numbers
// });

// console.log(evenNumbers);

// 5.every

// let numbers = [2,4,6,8];

// let evenNumbers = numbers.every(function(num) {
//   return num % 2 === 0;  // keep only even numbers
// });

// console.log(evenNumbers);

//    6.reduce

    // sum of numbers

// let numbers = [2,4,6,8];

// let evenNumbers = numbers.reduce(function(aca,num){
//     return aca+num;
// },0);
// console.log(evenNumbers);

//   multiply all numbers

// let numbers = [2,4,6,8];

// let evenNumbers = numbers.reduce(function(aca,num){
//     return aca*num;
// },1);
// console.log(evenNumbers);

//   find the maximum high number

// let numbers = [5, 12, 8, 130, 44];
// let row = numbers.reduce(function(a,b){
//     return a>b? a:b;
// },numbers[0]);
// console.log(row);

    // count occurance

//     let fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
//    let select = fruits.reduce(function(acc,frt){
//     acc[frt]=(acc[frt] || 0)+1;
//     return acc;
//    },{});
//    console.log(select);

    // 7.for of loop
     
    // loop through array
// let fruits = ["apple", "banana", "mango"];
// for (let fru of fruits){
//     console.log(fru);
// }
// for (let index in fruits){
//     console.log(index);
// }

    // loop through string

    // let fruit= "apple";
    // for(let one of fruit){
    //     console.log(one);
    // }

    // break and continue

//     let number=[20,3,5,12,9];
//   for(let num of number){
//     if(num===5)break;
//     console.log(num);
//   }

// 8.key

// let key =["hy","hello","how"];
// for (let kee of key.keys()){
//     console.log(kee);
// }

//   9.values()

// let val =["hy","hello","how"];
// for (let vaal of val.values()){
//     console.log(vaal);
// }

    // 10.entries

//     let end =["hy","hello","how"];
// for (let eee of end.entries()){
//     console.log(eee);
// }

// 11.flatMap

// let nums = [1, 2, 3];
// let add=nums.flatMap(n=> [n,n*2]);
// console.log(add);

// 12.reduce right

// Concatenate Strings Backwards

// let words = ["one", "two", "three"];

// let result = words.reduceRight((acc,word)=> acc +"-" + word + "end");

// console.log(result);

// Subtract Numbers Right to Left

// let nums = [10, 5, 1];
// let sub = nums.reduceRight((a,b)=> b-a);
// console.log(sub);




     

