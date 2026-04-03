// find the second largest number 

// let arr =[10,3,30,4,2];
// let first=-Infinity;
// let second=-Infinity;
// for(i=0;i<arr.length;i++){
//     if(arr[i]>first){
//         second=first;
//         first=arr[i];
//     }else if (arr[i]>second && arr[i]!==first){
//         second=arr[i]
//     }
// }
// console.log("second largest number:",second);

// factorial 

// function factorial(n){
//   let num=1;
//   for(i=1;i<=n;i++){
//       num*=i;
//   }
//     return num;
// }
// console.log(factorial(5));

// removing the multiple of 3

// for(i=0;i<arr.length;i++){
//     if(arr[i]%3!==0){
//         console.log(arr[i]);
        
//     }
// }

// 1st question

// Create an array of 5 numbers and print the sum.
// let arr=[2,4,6,8,10];
// let sum=arr.reduce(function(acc,cur){
//     return acc+cur;
// },0);
// console.log(sum);

// // Access the last element of an array.
// let last=arr.pop();
// console.log(last);

// // Find the length of an array.
// let leng=arr.length;
// console.log(leng);

// // 2nd question 

// // sort in ascending and descending order.
// let num=[5, 1, 8, 3];
// // ascending 

// num.sort(function(a,b){
//     return a-b;
// });
// console.log(num);

// // descending 

// num.sort(function(a,b){
//     return b-a;
// });
// console.log(num);

// // sort an array of object by price 

// const items = [{name: "Pen", price: 30}, {name: "Book", price: 100}];
// items.sort(function(a,b){
//     return b.price-a.price
// })
// console.log(items);

// // Print values from an array using for...of.

// let colors=["red","yellow","oranege","green"];
// for(let color of colors){
//     console.log(color);
// }

// // Print keys from an object using for...in.

// const user={
//     name:"ayra mehak",
//     age:1,
//     place:"calicut",
// }
// for(let key in user){
//     console.log(key+":"+user[key]); 
// }

// // Multiply each number in by 2 using .map().

// let arr= [1,2,3];
// let double=arr.map(function(a){
//     return a*2;
// });
// console.log(double);

// // Get all even numbers from 

// let  arr=[1,2,3,4,5];
// for(i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//         console.log(arr[i]);
//     }
// }

// // total price 

// const cart = [{price: 100}, {price: 200}];
// let sum=cart.reduce(function(a,b){
//     return a.price+b.price;
// })
// console.log(sum);

// // Print each item in with index.

// let arr=[10, 20, 30];
// let all=arr.forEach(function(each,index){
// console.log(index,each);

// // });

// //  Write a function to add 2 numbers

// function add(a,b){
// return a+b;
// }
// console.log(add(10,20));

// // Return the square of a number.

// function mult(a){
//     return a*a;
// }
// console.log(mult(10));

// // Anonymous Function(Ceate an anonymous function that logs "Hello".)

// let call=function(){
//     console.log("hello");
// }
// call();

// // Create an object with name, age, greet() method.

// const person={
//     name:"hidhaa",
//     age:20,
//     greet:function(){
//         console.log("hello,my name is "+this.name);
//     }
// }
// person.greet();

// // Add a method sayHi() to an object and call it.

// const user={
//     name:"hidhaa",
//     age:20,
// };
// user.sayhi=function(){
//     console.log("hello,my name is "+this.name); 
// }
// user.sayhi();


// let user={
//     name:"hidhaa",
//     greet:function(){
//         console.log("hello,my name is"+this.name);
        
//     }
// }
// user.greet();

// Destructure values from an array 

// let arr=[1, 2];
// let[a,b]=arr;
// console.log(a);
// console.log(b);

// for(let i=1;i<=10;i++){
//     console.log(`[5 x ${i}=${5*i}]`)
// }

// 1.question 

// Create an array of student objects, where each student has a name and a score.

// const students=[
//     {name:"hidha",score:20},
//     {name:"adam",score:30},
//     {name:"hawa",score:80}

// ]


// Use map() to create a new array containing only the student names.

// let datas=students.map(student=>student.name);
// console.log("students name:",datas);

// // Use filter() to get the list of students who scored above 75.

// let results=students.filter(student=>student.score>75);
// console.log("top score:",results);


// // Use reduce() to calculate the average score.

// let totalscore=students.reduce((a,b)=>a+b.score,0)
// console.log(totalscore);
// let averagescore=totalscore/students.length;
// console.log(averagescore);


// 2.question 

// Create a small JavaScript module that performs the following:
// 1. Declare a function expression that calculates the square of a number.
// let cal=function(a){
// return a*a;
// }
// console.log(cal(5));

// // 2. Convert it into an arrow function.
// let double=(a)=>{
//     return a*a;
// }
// console.log(double(5));

// // 3. Write an anonymous function and assign it to a variable that calculates the cube of a number.
// let cube=function(a){
// return a*a*a;
// }
// console.log(cube(5));

// // 4. Use an IIFE (Immediately Invoked Function Expression) to log a welcome message to the console.

// (function (){
//     console.log("welcome");
    
// }());

// 3.question 

// Create a person object with properties: firstName, lastName, and age.
// Add a method getFullName() that returns the full name using this.
// const person={
//     firstname:"ayra",
//     lastname:"mehak",
//     age:15,
//     getfullname:function() {
//         console.log(`fullname:${this.firstname} ${this.lastname}`);
//     }
// }
// person.getfullname();


// Add a method celebrateBirthday() that increases the age by 1.
// const person={
//     firstname:"ayra",
//     lastname:"mehak",
//     age:15,
//     celebratebirthday:function(){
//       console.log(person.age+1);
      
//     }
// }
// person.celebratebirthday();

// Log the result of calling both methods.

// const person={
//     firstname:"ayra",
//     lastname:"mehak",
//     age:15,
//     getfullname:function() {
//         console.log(`fullname:${this.firstname} ${this.lastname}`);
//     },

//        celebratebirthday:function(){
//      console.log(person.age+1);
      
//    }
// }
// person.getfullname();
// person.celebratebirthday();


// 4.Question

// // Create a new Map() to store student IDs as keys and student names as values.

// let data=new Map();
// data.set(100,"hidha")
// // console.log(data);

// // Add 5 students using set().

// data.set(101, "Alice");
// data.set(102, "Bob");
// data.set(103, "Charlie");
// data.set(104, "David");
// data.set(105, "Eve");
// // console.log(data);

// // Use get(), has(), and delete() to manipulate the data.

// console.log(data.get(100));
// console.log(data.has(105));
// console.log(data.delete(100));
// console.log(data.get(100));
// console.log(data);

// 5.Question

// //  Create an array with duplicate numbers:
// const nums = [1, 2, 3, 2, 4, 1, 5, 3];

// // Use a Set to remove duplicates and convert it back to an array.
// let unique=new Set(nums);
// console.log(unique);
// const array=[...unique];
// console.log(array);
// // Add a new number to the Set and check its size.

// unique.add(100);
// console.log(unique);
// console.log(unique.size);

// let arr1=[2,6,8,10];
// let arr2=[2,3,4,5,6,7,8];
// const same=new Set(arr1);
// let common=arr2.filter(items=>same.has(items))
// console.log(common);

// Create a Set with duplicate names and print how many unique names there are.

// let color=new Set();
// color.add("red")
// color.add("yellow")
// color.add("red")
// color.add("white")
// color.add(10)
// color.add(20)
// console.log(color);
// let exit=color.has(20);
// let del=color.delete("yellow");
// console.log(exit);
// console.log(color.size);
// console.log(color);


// Write a program to store the vowels (a, e, i, o, u) in a Set and check if "y" is a vowel.

// let vowels=new Set(["a","e","i","o","u"]);
// let present=vowels.has("y");
// console.log(present);

// Convert this array into a Set and print the size:

// let see=new Set(["apple", "banana", "apple", "orange", "banana"]);
// console.log(see.size);

// Loop through a Set of cities and print each one in uppercase.

// let cities=new Set(["kochi","banglure","goa","chennai"]);
// for(let city of cities){
//     console.log(city.toUpperCase());
    
// };

// let num=[2,3,4,5,6,7,1];
// for(let i=0;i<=num.length;i++){
//     for(let j=i;j<=num.length;j++){
//         if(num[i]+num[j]===10){
//             console.log(`${num[i]}+${num[j]}=10`);
            
//         }
//     }
// }

// Remove all duplicate values from an array without using Set.

// let arr = [1, 2, 3, 2, 4, 1, 5, 3];
// let unique=[];
// for(i=0;i<arr.length;i++){
//     if(unique.indexOf(arr[i])===-1){
//         unique.push(arr[i]);
//     }
// }
// console.log(unique);


// You have an array of student objects with {name, score}.
// const students=[
//     {name:"hidha",score:40},
//     {name:"adhu",score:30},
//     {name:"jamu",score:80},
// ]
// Filter out students with score < 50
// let top=students.filter((acc)=>{
//     return acc.score<50;
// })
// console.log(top);

// Sort them by score (descending)
// let dec=students.sort(function(a,b){
//     return b-a.score;
// })
// console.log(dec);

// Return just the names.
// let names=students.map(student=>student.name);
// console.log(names);

// Sort an array of strings by their length (shortest first).

// let arr=["green","yellow","blue","red"];
// let length=arr.sort((a,b)=>{
//     return a.length-b.length;
// })
// console.log(length);


// // Sort an array of products by price (ascending).

// const details=[
//     {name:"hana",price:100},
//     {mame:"dhilna",price:500},
//     {mame:"dia",price:200},
//     {mame:"shamna",price:700},
//     {mame:"sinu",price:300},
// ]
// let pri=details.sort((a,b)=>{
//     return a.price-b.price;
// })
// console.log(pri);

// Use for...in to print all keys and values of an object.
// const details=[
//     {name:"hana",price:100},
//     {mame:"dhilna",price:500},
//     {mame:"dia",price:200},
//     {mame:"shamna",price:733},
//     {mame:"sinu",price:337},
// ]
// // for(let key in details){
// //     console.log(key,details[key]);
    
// // }
// // Use for...of to iterate through an array of numbers and print only even numbers.
// let arr=[2,3,7,4,56]
// for(let val of arr){
//     if( val %2==0){
//         console.log(val);
        
//     }
// }

// Given an array of product prices, return a new array where each price has 18% GST added.

// let prices=[100,250,330,220,50];
// let gst=prices.map(price=>(price*18));
// console.log(gst);

// Given an array of names, return only the names starting with "A"

// let arr=["hidha","ayisha","hudha","anas"];
// let select=arr.filter((acc)=>{
//     return acc.startsWith("a");
// })
// console.log(select);

// Given an array of expenses, find the total.

// let expense=[100,200,300,50,100];
// let total=expense.reduce((acc,cur)=>{
//     return acc+cur;
// })
// console.log(total);

// // Find the most frequent element in an array using reduce.

// let frequent=expense.reduce((acc,cur)=>{
// return 
// })


// for in loop   (objects)

// let student={
//     name:"hidhaa",
//     age:20,
//     place:"calicut",
// }
// for(let details in student){
//     console.log(details+":"+student[details]);
    
// }

// Create an object car with properties (brand, model, year) and use for...in to print each property with its value.

// let car={
//     brand:"toyota",
//     model:"maruthi",
//     year:2004,
// }
// for(let key in car){
//     console.log(key+":"+car[key]);
    
// }

// : Sum values of an object

// let marks = { math: 90, science: 80, english: 85 };
// let total=0;
// for(let subject in marks){
//     total+=marks[subject];
// }
// console.log("total mark:"+total);

// find the average mark 

// let marks = { math: 90, science: 80, english: 85 };
// let total=0;
// let count=0;
// for(let subject in marks){
//     total+=marks[subject];
//     count++;
// }
//     let average=total/count;
// console.log("total mark:"+total);
// console.log("average mark:"+count);


// for of loop(array)

// let fruits=["apple","mango","orange","banana"];
// for(let items of fruits){
//     console.log(items);
    
// }

// Loop over an array of numbers and print each number multiplied by 2.

// let numbers=[10,20,30,40];
// for(let double of numbers){
//     console.log(double*2);
// }

// loop through a string 

// let word = "Hello";
// for(let single of word){
//     console.log(single);
    
// }

// Count how many vowels are in a given string using for...of.

// let word = "Hellooo";
// let vowels="aeiou";
// let count=0;
// for(let single of word){
//     if(vowels.includes(single)){
//         count++;
//     }
// }
// console.log("vowels:"+count);

// Task:
// Create a set of 5 numbers and print only the even numbers using for...of.
// let numbers=[1,2,3,4,5,6,7,8,9,10];
// let even=0;
// for(let num of numbers){
//     if(num%2==0){
//         console.log(num);

//     }
// }


// recursion 

// factorial of a number 

// function factorial(n){
//     if(n===0)return 1;
//     return n*factorial(n-1);
// }
// console.log(factorial(5));

//  Sum of numbers from 1 to n

// function sum(n){
//     if(n===0)return 0;
//     return n+sum(n-1);
// }
// console.log(sum(10));

// Reverse a string

// function Reverse(str){
//     if(str==="")return "";
//     return Reverse(str.slice(1))+str[0]
// }
// console.log(Reverse("good"));

// 1.rest parameters 

// sum of numbers 

// function sum(...number){
//      let total=0;
//      for(let num of number){
//         total+=num;
//      }
//        return total;
// }
// console.log(sum(10,20,30));

// function name(message,...balance){
//     for(let names of balance){
//         console.log(`${message} ${names}`);
        
//     }
// }
// name("hello","dia","hidha","irfan")


// // spread operator 

// // Merge two arrays

// let arr1=[1,2,3,4];
// let arr2=[5,6,7,8];
// let join=[...arr1,...arr2]
// console.log(join);

// // copy and modify 

// let fruits = ["apple", "banana"];
// let newfruits=[...fruits,"kiwi"]
// console.log(newfruits);

// // Spread in function calls

// let numbers = [5, 10, 15];
// console.log(Math.max(...numbers));


// array destructuring 

// let arr=["apple","mango","orange"];
// let[a,b,c]=arr;
// console.log(a);
// console.log(b);
// console.log(c);

// skipping items
// let [,b,c, ]=arr;
// console.log(b);

// swap variables 

// let a=10,b=20;
// [a,b]=[b,a];
// console.log(a);
// console.log(b);

// object destructuring 

// let person = { name: "Ali", age: 25 };
// let{name:a,age:b}=person;

// // renaming variables

// console.log(a);
// console.log(b);

                                                            // FOR LOOP QUESTIONS 

// // Print all elements of an array
// let fruits = ["apple", "banana", "mango"];
// for(let fruit of fruits){
//     console.log(fruit);
    
// }

// Sum all numbers in an array

// let nums = [10,20,30];
// let sum=0;
// for(let i=0;i<nums.length;i++){
//     sum+=nums[i];
// }
// console.log(sum);

    //    or 

// let nums = [10,20,30];
// let sum=0;
// for(let num of nums){
//     sum+=num;
// }
// console.log(sum);


// Find the largest number

// let nums = [3, 7, 2, 9, 5];
// let largest=0;
// for(i=0;i<nums.length;i++){
//     if(nums[i]>largest){
//         largest =nums[i]
//     }

//     }
// console.log(largest);

//  even numbers count 

//  let nums = [3, 7, 2, 9, 5];
//  let count=0;
//  for(let i=0;i<nums.length;i++){
//     if(nums[i]%2==0){
//        count++;
//     }
//  }
//   console.log(count);

//   Reverse an array without using .reverse()

// let nums = [1, 2, 3, 4];
// let newArr=[];
// for(let i=nums.length-1;i>=0;i--){
//     newArr.push(nums[i])

// }
// console.log(newArr);


                                                    // ARRAY METHOD QUESTIONS

// Double each number using map()

// let nums = [1, 2, 3];
// let newmap=nums.map((a)=>{
//     return a*2
// })
// console.log(newmap);

// Filter words longer than 4 letters

// let words = ["cat", "elephant", "dog", "tiger"];
// let letters=words.filter(function(acc){
//     return acc.length>4;
// })
// console.log(letters);

// Find the sum of all numbers using reduce()

// let nums = [5, 10, 15];
// let newarr=nums.reduce(function(acc,curr){
//     return acc+curr;
// },0)
// console.log(newarr);

// Capitalize all words using map()

// let words = ["hello", "world"];
// let newmap=words.map(function(a){
// return a.toUpperCase();
// })
// console.log(newmap);

// Remove last element using pop()

// let fruits = ["apple", "banana", "mango"];
// fruits.pop();
// console.log(fruits);

// Add two items at the end using push()

// let fruits = ["apple"];
// fruits.push("banana","orange");
// console.log(fruits);


// Flatten an array using .flat()

// let arr = [1, [2, 3], [4, 5]];
// let newarr=arr.flat(1);
// console.log(newarr);

// Get last two elements using .slice()

// let nums = [10, 20, 30, 40, 50];
// let newarr=nums.slice(3,5);
// console.log(newarr);

                                                             // FOR LOOP QUESTIONS 

// Count how many numbers are greater than 10.


// let nums=[100,20,3,5,30,9,8];
// let count=0;
// for(let i=0;i<nums.length;i++){
//     if(nums[i]>10){
//         count++;
//     }
// }
// console.log(count);

// Multiply each number by 3 and store in a new array.

//  let nums=[2,4,6,8,10];
//  let newarr=[];
//  for(let i=0;i<nums.length;i++){
//     newarr.push(nums[i]*3);
//  }
//  console.log(newarr);

// Find the index of a specific number in an array.

// let nums =[100,200,300,400,500];
// let target=300;
// let index=nums.indexOf(target);
// console.log(target,":",index);


    //   using for loop 

//     let nums =[100,200,300,400,500];
//     let target=400;
//     let index=-1
//     for(let i=0;i<nums.length;i++){
//         if(nums[i]===target){
//             index=i;
//         }
//     }
// console.log(target,index);

// Check if a word exists in an array of strings.

// let names=["hidha","shamna","hana","hudha","sinu"];
// let check=names.includes("hidha");
// console.log(check);

// Find the smallest number in an array.

// let nums =[2,4,6,8,9];
// let smallest=nums[0];
// for(let i=1;i<nums.length;i++){
//     if(nums[i]<smallest)
//         smallest=nums[i];
// }
// console.log(smallest);

// // Print all numbers in reverse order.

// let num=[1,2,3,4,5];
// let reverse=[];
// for(let i=num.length-1;i>=0;i--){
//     reverse.push(num[i])
// }
// console.log(reverse);

// // Count vowels in an array of words.

// let fruitss=["apple","orange","banana"];
// let vowels="aeiou";
// let count=0;
// for(let i=0;i<fruitss.length;i++){
//     for(let j=0;j<fruitss[i].length;j++){
//         if(vowels.includes(fruitss[i][j].toLowerCase())){
//             count++;
//         }
//     }
// }
// console.log(count);


// // Merge two arrays manually using a loop.

// let arrr1=[1,2,3,4,5];
// let arrr2=[6,7,8,9,10];
// let merged=[];
// for(let i=0;i<arrr1.length;i++){
//     merged.push(arrr1[i]);
// }
// for(let i=0;i<arrr2.length;i++){
//     merged.push(arrr2[i])
// }
// console.log(merged);


//                                                   // ARRAT METHOD QUESTIONS 

// // Use map() to square each number in an array.

// // let nums=[1,2,3,4,5];
// // let square=nums.map(a=>a*a);
// // console.log(square);


// // Use filter() to get only odd numbers.

// // let numbers=[1,2,3,4,5,6,7,8,9,10];
// // let odd=numbers.filter(function(a){
// //     return a%3==0;
// // })
// // console.log(odd);

// // Use reduce() to find the sum of numbers.

// // let numss=[10,20,30,40,50];
// // let sum=numss.reduce((a,b)=>a+b,0)
// // console.log(sum);

// // Use forEach() to print each element with its index.

// // let more=[10,20,30,40,50];
// // let each=more.forEach(function(value,index){
// //     console.log(`${value} := ${index}`);    
// // }
// // )

// // Use sort() to arrange numbers in ascending order.

// // let number=[20,10,4,33,27,12,5];
// // let sorted=number.sort((a,b)=>a-b);
// // console.log(sorted);

// // Use some() to check if any number is negative.

// // let nu=[20,10,4,33,27,12,5];
// // let negative=nu.some(num=>num<0);
// // console.log(negative);

// // Use every() to check if all numbers are positive.

// // let val=[20,10,4,33,27,12,5];
// // let every=val.every(num=>num>0);
// // console.log(every);

// // Use find() to get the first number greater than 50.

// // let get=[20,70,4,73,27,12,5];
// // let select=get.find(numb=>numb>50);
// // console.log(select);

// // Use includes() to check if "apple" exists in an array.

// //  let fruits=["apple","orange","banana"];
// //  let check=fruits.includes("apple")
// //  console.log(check);
 
// // Use concat() to merge two arrays.

// // let arr1=["hat","cat","dog"];
// // let arr2=["ball","sea","sweet"];
// // let merge=arr1.concat(arr2);
// // console.log(merge);


//                                          // ARRAY DESTRUCTURING QUESTIONS

// //  Destructure to get first and second colors into variables

// // let colors = ["red", "green", "blue"];
// // let[first,second,third]=colors
// // console.log(first);
// // console.log(second);

// //  Destructure to get first, skip the second, and store the third in a variable

// // let numbers = [10, 20, 30, 40];
// // let[first, ,third]=numbers
// // console.log(first);
// // console.log(third);

// // Destructure to get first two fruits and rest into another array

// // let fruits = ["apple", "banana", "orange", "grape"];
// // let[first,second,...third]=fruits;
// // console.log(first);
// // console.log(third);


//                                         //    OBJECT DESTRUCTURING QUESTIONS


// // Destructure to get name and age into variables                                        

// // let person = { name: "Ali", age: 25, city: "Delhi" };
// // let{name,age}=person;
// // console.log(name);
// // console.log(age);


// // Destructure brand as 'company' and price as 'cost'

// // let laptop = { brand: "Dell", model: "Inspiron", price: 50000 };

// // let{brand:company,price:cost}=laptop;
// // console.log(company);
// // console.log(cost);

// // Destructure to get math score into a variable

// // let student = {
// //   id: 101,
// //   fullName: "Sara Khan",
// //   scores: { math: 90, english: 85 }
// // };

// // let{scores:{math}}=student;
// // console.log(math);


// // Destructure to get username and first hobby

// // let user = {
// //   username: "hidha",
// //   hobbies: ["coding", "reading", "traveling"]
// // };
// // let{username,hobbies:[,second]}=user;
// // console.log(username);
// // console.log(second);


// // Destructure theme and the second language


// let settings = { theme: "dark", languages: ["JavaScript", "Python"] };

// let{theme,languages:[,secondd]}=settings;
// console.log(theme);
// console.log(secondd);


//                                                     // ARRAY DESTRUCTURING

//  // Destructure to get first color, skip second, and store the rest into another array.

// // let colors = ["red", "green", "blue", "yellow", "pink"];  
// // let[first, ,...full]=colors
// // console.log(first);
// // console.log(full);
                      
// // Destructure brand into a variable called carBrand, and model into carModel.

// // let car = { brand: "Toyota", model: "Camry", year: 2022 };
// // let{brand:carBrand,model:carModel}=car;
// // console.log(carBrand);
// // console.log(carModel);

// // Destructure to get title and department.

// // let employee = {
// //   name: "Amina",
// //   job: { title: "Developer", department: "IT" }
// // };

// // let{job:{title,department}}=employee;
// // console.log(title);
// // console.log(department);

// // Destructure to get name and the second pet.

// // let person1 = {
// //   name: "Sara",
// //   pets: ["dog", "cat", "parrot"]
// // };
// // let{name,pets:[,seconds,]}=person1;
// // console.log(name);
// // console.log(seconds);


// // Destructure to get username and country (default to "India" if not present).

// // let user1 = { username: "hidha" };
// // let{username,country="india"}=user1
// // console.log(username);
// // console.log(country);



//                                                 // SPREAD OPERATOR

// // Merge into new array using spread

// // let arr1 = [1, 2];
// // let arr2 = [3, 4];
// // // let merge=[...arr1,...arr2];
// // console.log(merge);

// // copy using spread

// // let fruits = ["apple", "banana", "orange"];
// // let copy=[...fruits];
// // console.log(copy);
// // console.log(fruits==copy);                   /*different arrays*/


// // Spread an array into function arguments:

// // function sum(a,b,c) {
// //   return a + b + c;
// // }
// // let numbers = [5, 10, 15];
// // console.log(sum(...numbers));


// // Merge two objects:

// // let obj1 = { a: 1, b: 2 };
// // let obj2 = { c: 3, d: 4 };
// // let merge={...obj1,...obj2}
// // console.log(merge);

// // let user = { name: "Hidha", age: 22 };
// // let clone={...user};
// // console.log(user==clone);

//                                         //  REST PARAMETER QUESTIONS

// // Write a function that sums any number of arguments:

// // function sum(...numbers){
// //     let total=0;
// //     for(let num of numbers){
// //         total+=num;
// //     }
// //     return total;
// // }                                        
// // console.log(sum(10,20,30));

// // function firstandrest(first,...rest){
// //     return {first,rest}
// // };
// // console.log(firstandrest(1,2,3,4,5));
// // console.log(firstandrest("a","b","c","d","e"));

// // Destructure to get first two elements and rest:

// // let colors = ["red", "green", "blue", "yellow"];
// // let[first,second,...rest]=colors
// // console.log(first);
// // console.log(second);
// // console.log(rest);

// // Function that multiplies all arguments by 2:

// // function muyltiply(...nums){
// //     return nums.map((a)=>a*2);
// // }
// // console.log(muyltiply(10,20,30));

// // Combine rest parameter with normal parameter:

// function greet(message, ...names) {
//   return names.map(name=>`$message,$name` )
// }
// console.log(greet("Hello", "Sara", "Amina", "Ali"));

// function reversestring(str){
//     return str.split("").reverse().join("");
// }
// console.log(reversestring("hidhaa"));


// // let arr=[2,4,6,8,10]
// function secondlargest(arr) {
//     let first=-Infinity;
//     let second=-Infinity;
//     for(let num of arr){
//         if(num>first){
//             second=first;
//             first=num;
//         }else if (num>=second && num!=first)
// {
//     second=num;
// }  
//   }
// return second;
// }
// console.log(secondlargest([2,4,6,8,10]));


// function countvowels(str){
// let vowels="aeiou";
// let count=0;
// for(let vow of str){
//     if(vowels.includes(vow))
//         count++;
// }
// return count;
// }
// console.log(countvowels("animal"));


// // function palindrome(str){
// //     let reverse=str.split("").reverse().join("");
// //     return str==reverse;
// // }
// // console.log(palindrome("madam"));

// // function factorial(n){
// //     let num=1;
// //     for(let i=1;i<=n;i++){
// //         num*=i;
// //     }
// //       return num;
// // }
// // console.log(factorial(5));


// function factorial(n){
//     return n<=1?1:n*factorial(n-1);
// }
// console.log(factorial(10));


// function removeduplicates(arr){
//     return [...new Set(arr)];
// }
// console.log(removeduplicates([2,3,4,2,3,1,1,6]));


// function factorial(n){
//     return n<=1?1:n*factorial(n-1);
// }
// console.log(factorial(5));


const users=[
    {name:"hidha",age:20},
    {name:"hudhaa",age:25},
    {name:"shamna",age:30},   
]
let [{name:name},{name:name2},{name:name3}]=users
let[{age:age1},{age:age2},{age:age3}]=users
console.log(age1+age2+age3);

                                            
                                                




































































