// // // // for alert we use alert function
// // // alert("Hello Anil!")
// // // // for confirmation we use confirm function like yes or no 
// // // // we can store the value of confirm in a variable

// // // let ans =confirm("Are you sure?")
// // // console.log(ans);

// // // // for writing any message/answer we use prompt
// // // // we can store the value of prompt in a variable
// // // let name = prompt("What is your name?")

// // // console.log(name);



// // // let a =10;
// // // let b = "10"

// // // // == vs ===

// // // // == compares the values 
// // // // it will compare the values of both variables and not the datatypes so the result is true

// // // if(a == b){
// // //     console.log("true ");
// // // }
// // // else{
// // //     console.log("false");
// // // }
// // // //but === compare the values and the datatypes
// // // // here is a number 10 but the datatype is string so the result is false
// // // if(a === b){
// // //     console.log("true ");
// // // }
// // // else{
// // //     console.log("false");
// // // }
// // // // != vs !==
// // // // != compares the values and not the datatypes so it gives the result as false means says the values are equal
// // // if(a != b){
// // //     console.log("true ");
// // // }
// // // else{
// // //     console.log("false");
// // // }


// // // // !== compares the values and the datatypes so it gives the result as true means says the values are not equal
// // // if(a !== b){
// // //     console.log("true ");
// // // }
// // // else{
// // //     console.log("false");
// // // }




// // // let unit = Number(prompt("Enter the bill amount"))

// // // if(unit>100){
// // //     console.log("Total amount is " ,unit*10);
    
// // // } else if(unit>50){
// // //     console.log("Total amount is " ,unit*8);
// // // }
// // // else{
// // //     console.log("Total amount is " ,unit*5);
// // // }


// // // what is function 
// // /*a function is block of code that performs a specific task and returns a value,
// // which is a very useful to make our code more readable and reusable.
// // and we can reuse the function many times*/
// // // how to write a function 
// // // function add(){
// // //     console.log("this is a very normal form of writing of function");
// // // }
// // // // why to write a function
// // /* we can reuse the function many times and
// //  dont have to write the same code again and again*/


// // // how to call a function
// // // add();

// // // //how to pass a parameter to a function and how to pass an argument to a function
// // // function multiply(a,b){ // a and b are the parameters
// // //    console.log(a*b);
    
// // // }

// // // multiply(2,3);// 2 and 3 are the arguments

// // // how to return a value from a function
// // //types of functions

// // // function abcd(){
// // //     // fn statement 
// // // }

// // // let xyz = function(){
// // //     // fn statement
// // // }

// // // function(){
// // //     // anonymous fn statement
// // // }

// // // ()=>{
// // //     // fat arrow function
// // // }

// // // let value = (a)=>{
// // //     // fat arrow with one parameter
// // // }

// // // value(10);


// // function num(a){
// //     return 200*a;
// // }

// // let num1 = num(10);

// // console.log(num1);



// // let num2 = ()=>12 // fat arrow with implicit return


// // console.log(num2());


// // // rest perameter and spread operator


// // // function values (a,b,c,...d){
// // //     console.log(a,b,c,d);
    
// // // }


// // // values(1,2,3,4,5,6,7,8,9,10);



// // // hoisting 

// // // var gives console undefined not gives an error because it is declared in the global scope
// // // let gives an error because it is declared in the local scope

// // // console.log(a);
// // // console.log(b);


// // // var a = 10;
// // // let b = 20


// // // iife -> immediately invoked function expression

// // (function abc(){
// //     console.log("Hello Anil");
// // })();

// // // we can store the iife function in any variable
// // let xyz = (function abc(){
// //     return {
// //         get: function(){
// //             return "Hello Anil";
// //         }
// //     }
// // })();
// // xyz.get();


// // // hofs -> higher order functions
// // // these are the functions that take another function as an argument 
// // // or return a function as a value


// // function abc(){
// //     return function (){
// //         console.log("Hello Anil this is a higher order function");
// //     }
// // }


// // abc()();


// // closures 
// // // a closure is a function that has access to the variables of
// //  its parent function even after the parent function has returned
// // ek aisa function jo return kre ek or function and jo return hua function hai vo use kre parent function ki value 


// function close(){
//     let a = 10;
//     return function(){
//         console.log(a);
//     }
// }

// close()();



// // function hello(fn){
// //     fn();
// // }


// // hello(function (){
// //     console.log("Hello Anil function calling another function");
// // })



// // function swap(a,b){
// //     let temp=0;
    
// //     temp=a;
// //     a=b;
// //     b=temp;
// //    console.log(a,b);
   

// // }



// // swap(10,20);


// // console.log(typeof("123"));
// // console.log(typeof(123));
// // console.log(typeof(null));
// // console.log(typeof(undefined));
// // console.log(typeof(true));
// // console.log(typeof(function(){}));

// // // forEach function 
// // // it is a higher order function that takes a function as an argument and executes it for each element of the array

// // const arr1 = [1,2,3,4,5,6,7,8,9,10]

// // arr1.forEach((value)=>{
// //     console.log(value);
// // })






// // // high order functions 
// // // map function 
// // // filter function
// // // reduce function


// // // 1. map funtion 
// // // definetion 
// // // map is a higher order function that takes a function as an argument and returns a new array  
// // // map ek naya array banata hai  and us array m har bar elements lata hai jo map ke andar se return hote hai

// // const arr = [1,2,3,4,5,6,7,8,9,10]

// // let values = arr.map((value)=>{
// //     return value*2
// // })

// // console.log(values);


// // // filter function
// // // definition 
// // // filter is a higher order function that takes a function as an argument and returns a new array  
// // // filter har values m iterate karta hai or ek naya array banata hai  and us array m har bar elements lata hai jo filter ke andar se return hote hai
// // // it return values based on condition means based on true or false 
// // // like if condition is true then it will return the value else it will not return the value
// // const arr2 = [1,2,3,4,5,6,7,8,9,10]

// // let values2 = arr2.filter((value)=>{
// //     return value%2==0 && value>5
// // })
// // let values3 = arr2.filter((value)=>{
// //     return value<5
// // })

// // console.log(values2);
// // console.log(values3);


// // // reduce function 
// // // definition 
// // // reduce is a higher order function that takes a function as an argument and returns a single value  
// // // reduce ek single value return karta hai jo map ke andar se return hote hai

// // const arr3 = [1,2,3,4,5,6,7,8,9,10]

// // let values4 = arr3.reduce((accumulator,value)=>{
// //     return accumulator*value;
// // },6)
// // console.log(values4);


// // // while loop


// // // structure 
// // /*
// // start;
// // while(end){
// //    code ;
// //    value change;

// // }

// // */

// // let i = 2;

// // while(i<30){
// //     let value = i*2;
// //     console.log(value);
// //     i+=2;
// // }



// // remove repeated values from an array

// const arr = [5,7,9,0,8,787,6,5,904,3,2,1];

// // const arr2 = [...new Set(arr)];
// // arr2.sort((a,b)=>b-a);
// // console.log(arr2[1]);


// // console.log("array without repeated values",arr2);

// console.log([...new Set(arr)].sort((a,b)=>{
//     return b-a
// })[1]);


// // count the most repeated value from an array


// const arr2 = [2,3,5,6,7,8,4,3,3,5,6,3,5,6,5,7,7]

// let obj = {};

// arr2.forEach((val)=>{
//     obj[val] === undefined? obj[val]=1 : obj[val]++;
// })

// console.log(obj);




// question make a .map() function and return a new array


const arr = [1,2,3,4,5,6,7,8,9,10]


function vap(arr, fn){
    let arr2 = [];
    for(let i = 0; i<arr.length; i++){
        arr2.push(fn(arr[i]));
    }

return arr2;

};


let arr3 = vap(arr,(value)=>{
    return value*2;
})
console.log(arr3);




