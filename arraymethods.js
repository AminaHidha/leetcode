// // 1.array length
// let a = ["apple","orange","banan","kiwi"];
// console.log(a.length);

// // loop through an array
// let colors=["red","yellow","blue","green"];
// for (i=0;i<colors.length;i++){
//     console.log(colors[i]);
// }

// // add elements at the end using length
// let numbers =[1,2,3,4];
// numbers[numbers.length]=5;
// console.log(numbers);

// // setting length
// let arr=[1,2,3,4,5];
// arr.length=3;
// console.log(arr);

// // 2.array to string
// let fruits=["apple","mango","orange"];
// let to=fruits.toString();
// console.log(to);

//  in object 
// const hello=[
//     {name:"hidha"},
//     {age:20},
//     {place:"calicut"}

// ];
// console.log("item" + `${this.name}${this.age}${this.place}`)
    


// // 3.array at()
// let name=["dia","hudha","jamu","rinu"];
// console.log(name.at(0));
// console.log(name.at(-2));

// // 4.array join()
// let join=["hy","hello","how"];
// console.log(join.join("-"));
// console.log(join.join(" "));
// console.log(join.join(""));

// // 5.array Pop()
// let some=["cat","dog","sparrow"];
// let remove=some.pop();
// console.log(some);
// console.log(remove);


// // 6.array Push()
// let b=["rose","lilly","jasmin"];
// // let c="hibiscus";
// // b.push(c);
// let newLength =b.push("red");
// console.log(newLength);
// console.log(b);

// search methods 
// // 1.indexOf()
// let a =["sky","blue","red","sky"];
// console.log(a.indexOf("blue"));
// console.log(a.indexOf("yellow"));
// console.log(a.indexOf("sky",1));

// 2.lastIndexOf()
// let b =["sky","blue","red","sky"];
// console.log(b.lastIndexOf("blue"));
// console.log(b.lastIndexOf("yellow"));
// console.log(b.lastIndexOf("sky",1));

// 3.array Find()
// let num = [1,2,3,4,5];
// let just=num.find
// (function(taste){
//    return taste>3;
// })
// console.log(just);

// let food =["tea","coffee","lime"];
// let result = food.find(function(slt)
// {
// return slt==="tea";
// })
// console.log(result);

//   in arrow function

// let a =["red","yellow","blue"];
// let b = a.find(colr=> colr==="blue");
// console.log(b);

// let a =["red","yellow","blue"];
// let b = a.find(colr=> colr==="green");
// console.log(b);

// let a =[1,2,3,4,5];
// let b = a.find(colr=> colr>2);
// console.log(b);

// 4.array find index()
// let num = [20,32,11,7,60];
// // let index = num.findIndex(function(some){
// // return some>20;
// // })
// let index=num.findIndex(see=> see>30);
// console.log(index);

// let fruits = ["guava","apple","mango"];
// let first= fruits.findIndex(letter=> letter.startsWith("m"));
// console.log(first);

// in object 
// let users=[
//     {name:"hidha",age:20},
//     {name:"mehak",age:30},
//     {name:"minnu",age:50}
// ];
// let index = users.findIndex(use=>use.age>=50);
// console.log(index);

// 5.findlast()
// let numbers =[20,45,2,8,20];
// // let select=numbers.findLast(num=>num>20);
// //    arrow function
// let select=numbers.findLast(function(num){
//     return num> 10;
// })
// console.log(select);

// in object
// let users=[
//     {name:"sara"},
//     {age:45},
//     {place:"usa"}
// ];
// let select=users.findLast(function(take){
//     return take.age === 45;
// })
// console.log(select);

// 6.findLastIndex()
// let num = [20,11,3,50,3];
// let index = num.findLastIndex(ind=> ind%2==0);
// console.log(index);

// 8.sort methods 
// 1 .array sort()
// let a =["dy","cello","bood"];
// a.sort();
// console.log(a);

// let a =[10,5,3,8];
// a.sort((a,b)=>a-b);
// console.log(a);

// let a =[10,5,3,8];
// a.sort((a,b)=>b-a);
// console.log(a);

// let a =["food","goods","tea"];
// a.sort((a,b)=>b.length-a.length);
// console.log(a);

// 2.array reverse
// let colors=["red","green","blue"];
// colors.reverse();
// console.log(colors);

// let numbers=[10,20,30,40,50];
// numbers.reverse();
// console.log(numbers);

// // let str="good morning";
// // let change=str.split("").reverse().join("");
// // console.log(change);
// // console.log(str);

// // reverse without (reverse())
// let arr=[2,3,4,5];
// let newArr=[];
// for( let i=arr.length-1;i>=0;i--){
//     newArr.push(arr[i]);
// }
// console.log(newArr);

// sort and reverse
// let fruits=["banana","orange","mango","apple"];
// fruits.sort();
// fruits.reverse();
// console.log(fruits);

// 3.ARRAY TO SORTED
// let bow = [12,80,3,52,20];
//  let change= bow.toSorted();
// console.log(change);
// console.log(bow);

// compare function
// let bow = [12,80,3,52,20];
// let sorted=bow.toSorted((a,b)=>a-b);
// console.log(sorted);

// toReversed()
// let bow = [12,80,3,52,20];
// let see=bow.toReversed();
// console.log(see);
// console.log(bow);


// sorting object

// const data =[
//     {name:"hidha",age:20},
//     {name:"mehak",age:12},
//     {name:"minnu",age:25}
// ];
// let check=data.sort(function(a,b){
//     return a.age-b.age;
// })
// arrow function
// data.sort((a,b)=>a.age-b.age);
// console.log(data);

// random sort(doubt)

// const numbers=[1,2,3,4,5];
// function cahnge(){
//     numbers.sort(function(){
//         return 0.5-Math.random()
//     });
// }
// document.write(numbers);


// array copyWithin()

// let number =[2,4,6,8,10];
// number.copyWithin(2,3);
// console.log(number);

// let number =[2,4,6,8,10];
// number.copyWithin(0,2,3);
// console.log(number);

// splice 

// let fruits = ["apple", "banana", "mango", "orange"];
// fruits.splice(1,2,"kiwi","papaya");
// console.log(fruits);

// to spliced

// let fruits = ["apple", "banana", "mango", "orange"];
// let arr=fruits.toSpliced(1,2,"kiwi","papaya");
// console.log(arr);

// slice 

// const fruits = ["Banana", "Orange", "Lemon", "Apple", "Mango"];
// const some =fruits.slice(2,5);
// console.log(some);


// for in loop 

// looping through an object 

let person = { name: "Ali", age: 25, city: "Delhi" };
for (let per in person){
    console.log(per,person[per]);
}

// looping throuh an array 

// let arr = ["apple","mango","kiwi"];
// for (let fruit in arr){
//     console.log(fruit,arr[fruit]);
// }

// for of loop

// looping through an array 

// let fruits = ["apple", "banana", "mango"];
// for (let fruit of fruits){
//     console.log(fruit);
// }

// looping through a string 

// let fruits = "apple";
// for (let fru of fruits){
//     console.log(fru);
// }

